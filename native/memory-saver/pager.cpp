// Copyright © 2026 MLX Contributors

#include <fcntl.h>
#include <pthread.h>
#include <unistd.h>

#include <algorithm>
#include <atomic>
#include <cerrno>
#include <cmath>
#include <condition_variable>
#include <cstdint>
#include <cstdlib>
#include <cstring>
#include <deque>
#include <iterator>
#include <limits>
#include <memory>
#include <mutex>
#include <stdexcept>
#include <system_error>
#include <thread>
#include <unordered_map>
#include <utility>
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

// Where a layer keeps one part of its first expert.
struct Chunk {
  std::shared_ptr<File> file;
  off_t offset;
};

// One expert on its way from the SSD into a slot.
struct Load {
  int expert, slot;
  int evicted;  // The expert that was in the slot, or -1.
  int pieces;
  std::atomic<int> left;
  std::atomic<bool> failed{false};
  bool called_off{false};
};

struct Piece {
  std::shared_ptr<Load> load;
  int fd;
  char* dest;
  size_t bytes;
  off_t offset;
};

// One request this size keeps an Apple SSD near its sequential speed.
constexpr size_t kReadBytes = 1 << 20;
constexpr size_t kPage = 1 << 14;
constexpr int kReaders = 12;
// More experts than this rarely arrive before the next layer starts.
constexpr size_t kMostAhead = 4;
// Pieces read ahead at once. The other threads stay free for urgent ones.
constexpr int kReadersAhead = 6;

// Reads whole pages into an aligned buffer first. With F_NOCACHE, macOS sends
// an unaligned read through the file cache and fetches far more than it needs.
bool read_pages(int fd, char* dest, size_t count, off_t offset) {
  struct Free {
    void operator()(void* p) const { std::free(p); }
  };
  thread_local std::unique_ptr<char, Free> pages;
  if (!pages) {
    void* memory = nullptr;
    if (posix_memalign(&memory, kPage, kReadBytes)) {
      return false;
    }
    pages.reset(static_cast<char*>(memory));
  }
  const size_t skip = offset % kPage;
  const size_t want = skip + count;
  const size_t length = (want + kPage - 1) / kPage * kPage;
  size_t have = 0;
  while (have < want) {
    auto n = pread(fd, pages.get() + have, length - have, offset - skip + have);
    if (n < 0 && errno == EINTR) {
      continue;
    }
    if (n <= 0) {
      return false;
    }
    have += n;
  }
  std::memcpy(dest, pages.get() + skip, count);
  return true;
}

// The threads that read. What a layer waits for goes before what the next one
// may need.
class Readers {
 public:
  static Readers& shared() {
    static auto* readers = new Readers;  // Never destroyed, as its threads run on.
    return *readers;
  }

  void add(std::vector<Piece> pieces, bool urgent) {
    {
      std::lock_guard lock(mutex_);
      auto& queue = urgent ? urgent_ : ahead_;
      std::move(pieces.begin(), pieces.end(), std::back_inserter(queue));
    }
    work_.notify_all();
  }

  // Help to read until all of these are in memory.
  void finish(const std::vector<std::shared_ptr<Load>>& loads) {
    std::unique_lock lock(mutex_);
    for (const auto& load : loads) {
      while (load->left > 0) {
        if (urgent_.empty()) {
          done_.wait(lock);
        } else {
          read_next(urgent_, lock);
        }
      }
    }
  }

  // Take what has not started of a load out of the queue, and say how many
  // pieces that is.
  int withdraw(Load& load) {
    std::lock_guard lock(mutex_);
    const auto count = static_cast<int>(std::erase_if(
        ahead_, [&](const Piece& piece) { return piece.load.get() == &load; }));
    load.left -= count;
    return count;
  }

 private:
  Readers() {
    for (int i = 0; i < kReaders; ++i) {
      std::thread([this] {
        pthread_set_qos_class_self_np(QOS_CLASS_USER_INITIATED, 0);
        std::unique_lock lock(mutex_);
        for (;;) {
          work_.wait(lock, [this] {
            return !urgent_.empty() || (!ahead_.empty() && reading_ahead_ < kReadersAhead);
          });
          if (urgent_.empty()) {
            ++reading_ahead_;
            read_next(ahead_, lock);
            --reading_ahead_;
            work_.notify_one();
          } else {
            read_next(urgent_, lock);
          }
        }
      }).detach();
    }
  }

  void read_next(std::deque<Piece>& queue, std::unique_lock<std::mutex>& lock) {
    const auto piece = std::move(queue.front());
    queue.pop_front();
    lock.unlock();
    if (!read_pages(piece.fd, piece.dest, piece.bytes, piece.offset)) {
      piece.load->failed = true;
    }
    lock.lock();
    if (--piece.load->left == 0) {
      done_.notify_all();
    }
  }

  std::mutex mutex_;
  std::condition_variable work_, done_;
  std::deque<Piece> urgent_, ahead_;
  int reading_ahead_{0};
};

class Bank {
 public:
  // `sizes` holds the bytes of each part of one expert. `files` and `offsets`
  // say where every layer keeps its first expert's parts, layer by layer.
  Bank(int experts, const std::vector<int>& files, const std::vector<int64_t>& offsets,
       const std::vector<size_t>& sizes) : sizes_(sizes) {
    const size_t parts = sizes.size();
    if (experts < 1 || parts == 0 || files.empty() || files.size() != offsets.size() ||
        files.size() % parts || experts % (files.size() / parts)) {
      throw std::invalid_argument("Invalid expert cache layout");
    }
    const size_t layers = files.size() / parts;
    per_layer_ = experts / layers;
    growth_ = std::pow(1.18, 1.0 / layers);
    std::unordered_map<int, std::shared_ptr<File>> handles;
    for (size_t i = 0; i < files.size(); ++i) {
      const auto bytes = sizes[i % parts];
      if (offsets[i] < 0 || bytes == 0 ||
          bytes > (std::numeric_limits<off_t>::max() - offsets[i]) / per_layer_) {
        throw std::invalid_argument("Invalid expert file extent");
      }
      if (!handles.count(files[i])) {
        handles[files[i]] = std::make_shared<File>(files[i]);
      }
      chunks_.push_back({handles.at(files[i]), offsets[i]});
    }
    slots_.resize(experts, -1);
    scores_.resize(experts, 0.0);
    needed_.resize(experts, 0);
  }

  ~Bank() { stop_loads(); }

  // Take other memory, which holds what the slots held as far as it goes. Each
  // array has a row per slot, for one part. Parts are kept apart because MLX
  // copies interleaved weights before its sorted gather.
  void resize(std::vector<mx::array> memory) {
    if (memory.size() != sizes_.size()) {
      throw std::invalid_argument("Every part of an expert needs memory");
    }
    const size_t slots = memory[0].shape(0);
    for (size_t p = 0; p < sizes_.size(); ++p) {
      memory[p].eval();
      if (slots < 1 || memory[p].nbytes() != slots * sizes_[p] ||
          !memory[p].flags().row_contiguous) {
        throw std::invalid_argument("Invalid memory for experts");
      }
    }
    stop_loads();
    for (size_t slot = slots; slot < owners_.size(); ++slot) {
      if (owners_[slot] >= 0) {
        slots_[owners_[slot]] = -1;
      }
    }
    owners_.resize(slots, -1);
    writing_.resize(slots, false);
    memory_ = std::move(memory);
  }

  // How many slots hold an expert.
  size_t filled() const {
    return std::count_if(owners_.begin(), owners_.end(), [](int expert) { return expert >= 0; });
  }

  // Experts already in memory, among `count` of them starting at `base`.
  std::vector<uint32_t> resident(size_t base, size_t count) const {
    std::vector<uint32_t> ids;
    for (size_t i = 0; i < count && base + i < slots_.size(); ++i) {
      if (slots_[base + i] >= 0) {
        ids.push_back(static_cast<uint32_t>(i));
      }
    }
    return ids;
  }

  // Experts used so far, how many of those a layer had to wait for, and how
  // many were read ahead.
  std::vector<uint64_t> counts() const { return {used_, waited_, ahead_}; }

  // Get a layer's experts into memory, and say which slot each one is in.
  void resolve(const uint32_t* ids, uint32_t* mapped, size_t count, size_t base) {
    // The GPU may already have its gather queued when an I/O error is reported.
    std::fill_n(mapped, count, 0);
    gain_ *= growth_;
    if (gain_ > 1e16) {
      for (auto& score : scores_) {
        score /= gain_;
      }
      gain_ = 1.0;
    }
    ++round_;
    std::vector<int> active;
    for (size_t i = 0; i < count; ++i) {
      const auto expert = checked(ids[i], base);
      scores_[expert] += gain_;
      if (std::exchange(needed_[expert], round_) != round_) {
        active.push_back(expert);
      }
    }
    if (active.size() > owners_.size()) {
      throw std::invalid_argument("Routed experts exceed the cache");
    }
    auto waiting = settle_loads();
    std::vector<int> missing;
    std::copy_if(active.begin(), active.end(), std::back_inserter(missing),
                 [this](int expert) { return slots_[expert] < 0; });
    used_ += active.size();
    waited_ += missing.size() + waiting.size();
    auto room = slots_to_fill(missing.size());
    if (room.size() < missing.size()) {
      // Wrong guesses are still being written to some.
      Readers::shared().finish(loads_);
      settle_loads();
      room = slots_to_fill(missing.size());
    }
    for (auto& load : start_loads(missing, room, true)) {
      waiting.push_back(std::move(load));
    }
    Readers::shared().finish(waiting);
    if (std::any_of(waiting.begin(), waiting.end(),
                    [](const auto& load) { return load->failed.load(); })) {
      stop_loads();
      std::fill(slots_.begin(), slots_.end(), -1);
      std::fill(owners_.begin(), owners_.end(), -1);
      throw std::runtime_error("Incomplete SSD expert read");
    }
    for (size_t i = 0; i < count; ++i) {
      mapped[i] = static_cast<uint32_t>(slots_[base + ids[i]]);
    }
  }

  // Start to read experts that the next layer may need, the likeliest first.
  // `ids` has `per_token` experts of each token.
  void read_ahead(const uint32_t* ids, size_t count, size_t per_token, size_t base) {
    std::vector<int> missing;
    for (size_t rank = 0; rank < per_token; ++rank) {
      for (size_t i = rank; i < count; i += per_token) {
        const auto expert = checked(ids[i], base);
        if (std::exchange(needed_[expert], round_) != round_ && slots_[expert] < 0) {
          missing.push_back(expert);
        }
      }
    }
    missing.resize(std::min(missing.size(), kMostAhead));
    const auto room = slots_to_fill(missing.size());
    missing.resize(room.size());
    ahead_ += missing.size();
    start_loads(missing, room, false);
  }

 private:
  int checked(uint32_t id, size_t base) const {
    if (base >= slots_.size() || id >= slots_.size() - base) {
      throw std::invalid_argument("Expert ID outside the model");
    }
    return static_cast<int>(base + id);
  }

  // At most `count` slots to read into. Empty ones come first, then those of
  // the experts used least that this round does not need.
  std::vector<int> slots_to_fill(size_t count) const {
    std::vector<int> slots;
    if (count == 0) {
      return slots;
    }
    std::vector<std::pair<double, int>> found;
    found.reserve(owners_.size());
    for (size_t slot = 0; slot < owners_.size(); ++slot) {
      const auto expert = owners_[slot];
      if (!writing_[slot] && (expert < 0 || needed_[expert] != round_)) {
        found.emplace_back(expert < 0 ? -1.0 : scores_[expert], static_cast<int>(slot));
      }
    }
    count = std::min(count, found.size());
    std::partial_sort(found.begin(), found.begin() + count, found.end());
    for (size_t i = 0; i < count; ++i) {
      slots.push_back(found[i].second);
    }
    return slots;
  }

  std::vector<std::shared_ptr<Load>> start_loads(
      const std::vector<int>& experts, const std::vector<int>& slots, bool urgent) {
    std::vector<std::shared_ptr<Load>> loads;
    std::vector<Piece> pieces;
    for (size_t i = 0; i < experts.size(); ++i) {
      const auto expert = experts[i], slot = slots[i];
      auto load = std::make_shared<Load>();
      load->expert = expert;
      load->slot = slot;
      load->evicted = owners_[slot];
      if (load->evicted >= 0) {
        slots_[load->evicted] = -1;
      }
      owners_[slot] = expert;
      slots_[expert] = slot;
      writing_[slot] = true;
      const auto row = expert % per_layer_;
      const auto first = pieces.size();
      for (size_t p = 0; p < sizes_.size(); ++p) {
        const auto bytes = sizes_[p];
        const auto& chunk = chunks_[expert / per_layer_ * sizes_.size() + p];
        auto dest = memory_[p].data<char>() + slot * bytes;
        const auto from = static_cast<size_t>(chunk.offset) + row * bytes;
        for (size_t at = from; at < from + bytes;) {
          // End every piece but the last on a page, so no page is read twice.
          const auto end = std::min(at / kPage * kPage + kReadBytes, from + bytes);
          pieces.push_back(
              {load, chunk.file->fd, dest + (at - from), end - at, static_cast<off_t>(at)});
          at = end;
        }
      }
      load->pieces = static_cast<int>(pieces.size() - first);
      load->left = load->pieces;
      loads_.push_back(load);
      loads.push_back(std::move(load));
    }
    if (!pieces.empty()) {
      Readers::shared().add(std::move(pieces), urgent);
    }
    return loads;
  }

  // Go through what was still being read. Gives what this round needs of it,
  // and calls off the rest.
  std::vector<std::shared_ptr<Load>> settle_loads() {
    std::vector<std::shared_ptr<Load>> waiting;
    std::vector<std::shared_ptr<Load>> loads;
    for (auto& load : loads_) {
      bool done = load->left == 0;
      if (done && !load->called_off && load->failed) {
        slots_[load->expert] = owners_[load->slot] = -1;
      } else if (!done && !load->called_off) {
        if (needed_[load->expert] == round_) {
          waiting.push_back(load);
        } else if (const auto withdrawn = Readers::shared().withdraw(*load)) {
          load->called_off = true;
          done = load->left == 0;
          // An untouched slot still holds what it had.
          const bool untouched = withdrawn == load->pieces && load->evicted >= 0 &&
              slots_[load->evicted] < 0;
          slots_[load->expert] = -1;
          owners_[load->slot] = untouched ? load->evicted : -1;
          if (untouched) {
            slots_[load->evicted] = load->slot;
          }
        }
      }
      if (done) {
        writing_[load->slot] = false;
      } else {
        loads.push_back(std::move(load));
      }
    }
    loads_ = std::move(loads);
    return waiting;
  }

  // Make sure that nothing writes to the slots any more.
  void stop_loads() {
    for (const auto& load : loads_) {
      Readers::shared().withdraw(*load);
    }
    Readers::shared().finish(loads_);
    loads_.clear();
    std::fill(writing_.begin(), writing_.end(), false);
  }

  std::vector<size_t> sizes_;  // The bytes of each part of one expert.
  size_t per_layer_{0};
  std::vector<Chunk> chunks_;
  std::vector<mx::array> memory_;    // The slots of each part.
  std::vector<int> slots_, owners_;  // Each expert's slot, and each slot's expert.
  std::vector<bool> writing_;        // Slots that a load may still write to.
  std::vector<double> scores_;       // How often, and how lately, each expert was used.
  double gain_{1.0}, growth_{1.0};
  std::vector<uint64_t> needed_;  // The last round that needed each expert.
  uint64_t round_{0};
  std::vector<std::shared_ptr<Load>> loads_;
  uint64_t used_{0}, waited_{0}, ahead_{0};
};

class Resolve : public mx::UnaryPrimitive {
 public:
  Resolve(std::shared_ptr<Bank> bank, size_t base, std::shared_ptr<Bank> next, size_t next_base)
      : UnaryPrimitive(mx::default_stream(mx::Device::cpu)), bank_(std::move(bank)),
        next_(std::move(next)), base_(base), next_base_(next_base) {}
  const char* name() const override { return "ResolveExperts"; }
  void eval_gpu(const std::vector<mx::array>&, mx::array&) override {
    throw std::logic_error("Expert reads require the CPU stream");
  }
  void eval_cpu(const std::vector<mx::array>& inputs, mx::array& out) override {
    out.set_data(mx::allocator::malloc(out.nbytes()));
    auto& encoder = mx::cpu::get_command_encoder(stream());
    for (const auto& ids : inputs) {
      encoder.set_input_array(ids);
    }
    encoder.set_output_array(out);
    const auto& ids = inputs[0];
    encoder.dispatch([bank = bank_, base = base_, ids = ids.data<uint32_t>(),
                      slots = out.data<uint32_t>(), count = ids.size()] {
      bank->resolve(ids, slots, count, base);
    });
    if (next_) {
      const auto& ahead = inputs[1];
      encoder.dispatch([bank = next_, base = next_base_, ids = ahead.data<uint32_t>(),
                        count = ahead.size(), per_token = ahead.shape(-1)] {
        bank->read_ahead(ids, count, per_token, base);
      });
    }
  }

 private:
  std::shared_ptr<Bank> bank_, next_;
  size_t base_, next_base_;
};

mx::array expert_ids(const mx::array& indices) {
  return mx::contiguous(mx::astype(indices, mx::uint32));
}
}  // namespace

NB_MODULE(_qwen4_ssd_pager, m) {
  nb::class_<Bank>(m, "Bank")
      .def(nb::init<int, const std::vector<int>&, const std::vector<int64_t>&,
                    const std::vector<size_t>&>(),
           nb::arg("experts"), nb::arg("files"), nb::arg("offsets"), nb::arg("sizes"))
      .def("resize", &Bank::resize)
      .def("filled", &Bank::filled)
      .def("resident", &Bank::resident)
      .def("counts", &Bank::counts);
  m.def("resolve", [](std::shared_ptr<Bank> bank, const mx::array& indices, size_t base) {
    auto ids = expert_ids(indices);
    return mx::array(ids.shape(), mx::uint32,
                     std::make_shared<Resolve>(std::move(bank), base, nullptr, 0), {ids});
  });
  // The same, and start to read what the next layer may need.
  m.def("resolve", [](std::shared_ptr<Bank> bank, const mx::array& indices, size_t base,
                      std::shared_ptr<Bank> next, const mx::array& guesses, size_t next_base) {
    auto ids = expert_ids(indices);
    return mx::array(
        ids.shape(), mx::uint32,
        std::make_shared<Resolve>(std::move(bank), base, std::move(next), next_base),
        {ids, expert_ids(guesses)});
  });
}
