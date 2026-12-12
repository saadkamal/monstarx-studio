// Copyright © 2026 MLX Contributors

#include <dispatch/dispatch.h>
#include <fcntl.h>
#include <unistd.h>

#include <algorithm>
#include <atomic>
#include <cerrno>
#include <cmath>
#include <cstdint>
#include <limits>
#include <memory>
#include <stdexcept>
#include <system_error>
#include <unordered_map>
#include <vector>

#include <mlx/backend/cpu/encoder.h>
#include <mlx/ops.h>
#include <mlx/primitives.h>
#include <nanobind/nanobind.h>
#include <nanobind/stl/shared_ptr.h>
#include <nanobind/stl/vector.h>

namespace mx = mlx::core;
namespace nb = nanobind;

namespace {
struct File {
  explicit File(int fd) : fd(fcntl(fd, F_DUPFD_CLOEXEC, 0)) {
    if (this->fd < 0) {
      throw std::system_error(errno, std::generic_category(), "Duplicate expert file");
    }
  }
  ~File() { close(fd); }
  int fd;
};

struct Chunk {
  std::shared_ptr<File> file;
  off_t offset;
  size_t bytes;
};

bool read_at(int fd, char* dest, size_t count, off_t offset) {
  while (count) {
    auto n = pread(fd, dest, count, offset);
    if (n < 0 && errno == EINTR) {
      continue;
    }
    if (n <= 0) {
      return false;
    }
    dest += n;
    offset += n;
    count -= static_cast<size_t>(n);
  }
  return true;
}

class Bank {
 public:
  Bank(int experts, int slots, const mx::array& arena,
       const std::vector<int>& files, const std::vector<int64_t>& offsets,
       const std::vector<size_t>& sizes) : arena_(arena) {
    if (slots < 1 || experts < slots || files.empty() ||
        files.size() != offsets.size() || files.size() != sizes.size() ||
        arena.dtype() != mx::uint8 || !arena.flags().row_contiguous) {
      throw std::invalid_argument("Invalid expert cache layout");
    }
    mapping_.resize(experts, -1);
    owners_.resize(slots, -1);
    stamps_.resize(slots, 0);
    std::unordered_map<int, std::shared_ptr<File>> handles;
    for (size_t i = 0; i < files.size(); ++i) {
      auto bytes = sizes[i];
      if (offsets[i] < 0 || !bytes || bytes > arena.size() / slots - row_bytes_ ||
          bytes > (std::numeric_limits<off_t>::max() - offsets[i]) /
                      static_cast<size_t>(experts)) {
        throw std::invalid_argument("Invalid expert file extent");
      }
      if (!handles.count(files[i])) {
        handles[files[i]] = std::make_shared<File>(files[i]);
      }
      chunks_.push_back({handles.at(files[i]), offsets[i], bytes});
      row_bytes_ += bytes;
    }
    arena_.eval();
  }

  void favor_frequent(size_t layers) {
    if (layers == 0) {
      throw std::invalid_argument("Layer count must be positive");
    }
    scores_.assign(mapping_.size(), 0.0);
    growth_ = std::pow(1.18, 1.0 / layers);
  }

  void resolve(const uint32_t* ids, uint32_t* mapped, size_t count, size_t base) {
    // The GPU may already have its gather queued when an I/O error is reported.
    std::fill_n(mapped, count, 0);
    std::vector<uint32_t> active;
    active.reserve(count);
    const auto boundary = clock_;
    if (!scores_.empty()) {
      gain_ *= growth_;
      if (gain_ > 1e16) {
        for (auto& score : scores_) {
          score /= gain_;
        }
        gain_ = 1.0;
      }
    }
    for (size_t i = 0; i < count; ++i) {
      if (base >= mapping_.size() || ids[i] >= mapping_.size() - base) {
        throw std::invalid_argument("Expert ID outside the model");
      }
      active.push_back(static_cast<uint32_t>(base + ids[i]));
      if (!scores_.empty()) {
        scores_[base + ids[i]] += gain_;
      }
    }
    std::sort(active.begin(), active.end());
    active.erase(std::unique(active.begin(), active.end()), active.end());
    if (active.size() > owners_.size()) {
      throw std::invalid_argument("Routed experts exceed the cache");
    }
    std::vector<uint32_t> missing;
    for (auto expert : active) {
      int slot = mapping_[expert];
      if (slot < 0) {
        missing.push_back(expert);
      } else {
        stamps_[slot] = ++clock_;
      }
    }
    // Touch all resident experts before choosing victims for this batch.
    for (auto expert : missing) {
      int slot = 0;
      if (scores_.empty()) {
        slot = static_cast<int>(std::min_element(stamps_.begin(), stamps_.end())
                                - stamps_.begin());
      } else {
        double lowest = std::numeric_limits<double>::infinity();
        for (size_t s = 0; s < owners_.size(); ++s) {
          if (owners_[s] < 0) {
            slot = static_cast<int>(s);
            break;
          }
          auto score = scores_[owners_[s]];
          if (stamps_[s] <= boundary && score < lowest) {
            lowest = score;
            slot = static_cast<int>(s);
          }
        }
      }
      if (owners_[slot] >= 0) {
        mapping_[owners_[slot]] = -1;
      }
      owners_[slot] = static_cast<int>(expert);
      mapping_[expert] = slot;
      stamps_[slot] = ++clock_;
    }
    struct Reads {
      Bank& bank;
      const std::vector<uint32_t>& missing;
      std::atomic<bool> failed{false};
    } reads{*this, missing};
    auto read_one = [](void* context, size_t i) {
      auto& work = *static_cast<Reads*>(context);
      if (!work.bank.fill(work.missing[i])) {
        work.failed.store(true);
      }
    };
    if (missing.size() == 1) {
      read_one(&reads, 0);
    } else if (!missing.empty()) {
      auto queue = dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0);
      dispatch_apply_f(missing.size(), queue, &reads, read_one);
    }
    if (reads.failed.load()) {
      std::fill(mapping_.begin(), mapping_.end(), -1);
      std::fill(owners_.begin(), owners_.end(), -1);
      std::fill(stamps_.begin(), stamps_.end(), 0);
      throw std::runtime_error("Incomplete SSD expert read");
    }
    for (size_t i = 0; i < count; ++i) {
      mapped[i] = static_cast<uint32_t>(mapping_[base + ids[i]]);
    }
  }

 private:
  bool fill(uint32_t expert) {
    auto dest = arena_.data<char>() + mapping_[expert] * row_bytes_;
    for (const auto& chunk : chunks_) {
      if (!read_at(chunk.file->fd, dest, chunk.bytes, chunk.offset + expert * chunk.bytes)) {
        return false;
      }
      dest += chunk.bytes;
    }
    return true;
  }

  mx::array arena_;
  std::vector<Chunk> chunks_;
  std::vector<int> mapping_, owners_;
  std::vector<uint64_t> stamps_;
  std::vector<double> scores_;
  double gain_{1.0}, growth_{1.0};
  size_t row_bytes_{0};
  uint64_t clock_{0};
};

class Resolve : public mx::UnaryPrimitive {
 public:
  Resolve(std::shared_ptr<Bank> bank, size_t base)
      : UnaryPrimitive(mx::default_stream(mx::Device::cpu)), bank_(std::move(bank)),
        base_(base) {}
  const char* name() const override { return "ResolveQwenExperts"; }
  void eval_gpu(const std::vector<mx::array>&, mx::array&) override {
    throw std::logic_error("Expert reads require the CPU stream");
  }
  void eval_cpu(const std::vector<mx::array>& inputs, mx::array& out) override {
    const auto& ids = inputs.front();
    out.set_data(mx::allocator::malloc(out.nbytes()));
    auto& encoder = mx::cpu::get_command_encoder(stream());
    encoder.set_input_array(ids);
    encoder.set_output_array(out);
    encoder.dispatch([bank = bank_, base = base_, ids = ids.data<uint32_t>(),
                      slots = out.data<uint32_t>(), count = ids.size()] {
      bank->resolve(ids, slots, count, base);
    });
  }

 private:
  std::shared_ptr<Bank> bank_;
  size_t base_;
};
}  // namespace

NB_MODULE(_qwen4_ssd_pager, m) {
  nb::class_<Bank>(m, "Bank")
      .def(nb::init<int, int, const mx::array&, const std::vector<int>&,
                    const std::vector<int64_t>&, const std::vector<size_t>&>())
      .def("favor_frequent", &Bank::favor_frequent);
  m.def("resolve", [](std::shared_ptr<Bank> bank, const mx::array& indices, size_t base) {
    auto ids = mx::contiguous(mx::astype(indices, mx::uint32));
    return mx::array(ids.shape(), mx::uint32,
                     std::make_shared<Resolve>(std::move(bank), base), {ids});
  });
}
