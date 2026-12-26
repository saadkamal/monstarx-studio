"""What Memory Saver asks macOS, and how it reads a safetensors header."""

import ctypes
import json
import mmap
import os
import struct

MIB = 1024**2
LIBC = ctypes.CDLL(None)
LIBC.mmap.restype = ctypes.c_void_p
LIBC.mmap.argtypes = [
    ctypes.c_void_p,
    ctypes.c_size_t,
    ctypes.c_int,
    ctypes.c_int,
    ctypes.c_int,
    ctypes.c_longlong,
]
MAP_FIXED = 0x10  # From sys/mman.h. Python does not have it.


class ProcessUsage(ctypes.Structure):
    # Darwin's rusage_info_v4, from sys/resource.h.
    _fields_ = [
        ("uuid", ctypes.c_uint8 * 16),
        ("cpu_and_pages", ctypes.c_uint64 * 7),
        ("footprint", ctypes.c_uint64),
        ("process_and_child_times", ctypes.c_uint64 * 8),
        ("disk_read", ctypes.c_uint64),
        ("write_and_cpu_counters", ctypes.c_uint64 * 11),
        ("peak_footprint", ctypes.c_uint64),
        ("remaining_counters", ctypes.c_uint64 * 6),
    ]

    @classmethod
    def read(cls):
        usage = cls()
        if LIBC.proc_pid_rusage(os.getpid(), 4, ctypes.byref(usage)):
            raise OSError("Could not read process memory usage")
        return usage


def fresh_pages(memory, start):
    """Replace a private mapping from `start` on with pages that take no memory yet.

    The address stays the same, and the old pages are freed when nothing uses
    them any more, such as a GPU buffer.
    """
    if start >= len(memory):
        return
    address = ctypes.addressof(ctypes.c_char.from_buffer(memory)) + start
    protection = mmap.PROT_READ | mmap.PROT_WRITE
    flags = mmap.MAP_ANON | mmap.MAP_PRIVATE | MAP_FIXED
    if LIBC.mmap(address, len(memory) - start, protection, flags, -1, 0) != address:
        raise OSError("Could not give memory back")


def safetensors_header(file):
    length = struct.unpack("<Q", file.read(8))[0]
    if length > min(100_000_000, os.fstat(file.fileno()).st_size - 8):
        raise ValueError("Invalid safetensors header length")
    return 8 + length, json.loads(file.read(length))


def memory_pressure():
    level = ctypes.c_int()
    size = ctypes.c_size_t(ctypes.sizeof(level))
    if LIBC.sysctlbyname(
        b"kern.memorystatus_vm_pressure_level",
        ctypes.byref(level),
        ctypes.byref(size),
        None,
        0,
    ):
        return 1
    return level.value
