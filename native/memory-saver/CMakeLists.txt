cmake_minimum_required(VERSION 3.25)
project(qwen4_ssd_pager LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

find_package(Python 3.10 COMPONENTS Interpreter Development.Module REQUIRED)
execute_process(COMMAND "${Python_EXECUTABLE}" -m mlx --cmake-dir
  OUTPUT_VARIABLE MLX_ROOT OUTPUT_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL ANY)
execute_process(COMMAND "${Python_EXECUTABLE}" -m nanobind --cmake_dir
  OUTPUT_VARIABLE nanobind_ROOT OUTPUT_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL ANY)
find_package(MLX CONFIG REQUIRED)
find_package(nanobind CONFIG REQUIRED)
nanobind_add_module(_qwen4_ssd_pager NB_STATIC NB_DOMAIN mlx pager.cpp)
target_link_libraries(_qwen4_ssd_pager PRIVATE mlx)
set_target_properties(_qwen4_ssd_pager PROPERTIES INSTALL_RPATH "@loader_path/mlx/lib")
install(TARGETS _qwen4_ssd_pager LIBRARY DESTINATION .)
