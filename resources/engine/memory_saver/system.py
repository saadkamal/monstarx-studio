"""What Memory Saver asks macOS, and how it reads a safetensors header."""

import ctypes
import json
import os
import struct

MIB = 1024**2
LIBC = ctypes.CDLL(None)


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
