#
# Salkim modifications by Erhan Bilgili on 2026-10-14 and 2026-11-03.
#
# Copyright (c) 2019-2022 Hans-Kristian Arntzen for Valve Corporation
#
# SPDX-License-Identifier: MIT
#
# Permission is hereby granted, free of charge, to any person obtaining
# a copy of this software and associated documentation files (the
# "Software"), to deal in the Software without restriction, including
# without limitation the rights to use, copy, modify, merge, publish,
# distribute, sublicense, and/or sell copies of the Software, and to
# permit persons to whom the Software is furnished to do so, subject to
# the following conditions:
#
# The above copyright notice and this permission notice shall be
# included in all copies or substantial portions of the Software.
#
# THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
# EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
# MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
# IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
# CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
# TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
# SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

cmake_minimum_required(VERSION 3.10)
set(CMAKE_CXX_STANDARD 14)
set(CMAKE_C_STANDARD 99)
project(dxil-spirv-salkim LANGUAGES CXX C)

add_library(dxil-debug STATIC debug/logging.hpp debug/logging.cpp)
target_include_directories(dxil-debug PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/debug)
set_target_properties(dxil-debug PROPERTIES POSITION_INDEPENDENT_CODE ON)

option(DXIL_SPIRV_CLI "Enable CLI support." ON)
option(DXIL_SPIRV_NATIVE_LLVM "Enable native LLVM support." OFF)
option(DXIL_SPV_MISC_CLI "Enable misc CLI apps." OFF)
option(DXIL_SPV_FUZZ_CLI "Enable fuzzer CLI apps. Requires Granite to be symlinked in." OFF)
option(DXIL_SPIRV_TESTS "Enable compiler unit tests." OFF)

include(GNUInstallDirs)

if (CMAKE_COMPILER_IS_GNUCXX OR (${CMAKE_CXX_COMPILER_ID} MATCHES "Clang"))
    set(DXIL_SPV_CXX_FLAGS -Wall -Wextra -Wno-missing-field-initializers -Wno-empty-body -Wno-unused-parameter -fno-exceptions -fno-rtti -fvisibility=hidden)
elseif (MSVC)
    set(DXIL_SPV_CXX_FLAGS /D_CRT_SECURE_NO_WARNINGS /wd4996 /wd4244 /wd4267 /wd4244 /wd4309 /wd4005 /MP /DNOMINMAX)
endif()

add_library(dxil-utils STATIC util/thread_local_allocator.hpp util/thread_local_allocator.cpp)
find_package(Threads REQUIRED)
target_link_libraries(dxil-utils PUBLIC Threads::Threads)
target_include_directories(dxil-utils PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/util)
target_compile_options(dxil-utils PRIVATE ${DXIL_SPV_CXX_FLAGS})
set_target_properties(dxil-utils PROPERTIES POSITION_INDEPENDENT_CODE ON)

add_subdirectory(third_party EXCLUDE_FROM_ALL)
add_subdirectory(bc EXCLUDE_FROM_ALL)
add_subdirectory(external EXCLUDE_FROM_ALL)

add_library(spirv-module STATIC
        ir.hpp
        descriptor_qa.cpp descriptor_qa.hpp
        spirv_module.hpp spirv_module.cpp
        spirv_module_instrumentation.hpp spirv_module_instrumentation.cpp)
set_target_properties(spirv-module PROPERTIES POSITION_INDEPENDENT_CODE ON)
target_include_directories(spirv-module PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})
target_link_libraries(spirv-module PUBLIC glslang-spirv-builder dxil-spirv-headers)
target_link_libraries(spirv-module PRIVATE dxil-utils dxil-debug)
target_compile_options(spirv-module PRIVATE ${DXIL_SPV_CXX_FLAGS})

add_library(dxil-converter STATIC
        memory_stream.hpp memory_stream.cpp
        llvm_bitcode_parser.hpp llvm_bitcode_parser.cpp
        dxil.hpp
        dxil_converter.hpp dxil_converter.cpp
        cfg_structurizer.hpp cfg_structurizer.cpp
        cfg_structurizer_debug.cpp cfg_structurizer_operations.cpp
        cfg_structurizer_passes.cpp cfg_structurizer_traversal.cpp
        node_pool.hpp node_pool.cpp
        node.hpp node.cpp
        dxil_parser.hpp dxil_parser.cpp
        scratch_pool.hpp
        opcodes/converter_impl.hpp
        opcodes/opcodes.hpp
        opcodes/dxil/dxil_common.hpp opcodes/dxil/dxil_common.cpp
        opcodes/dxil/dxil_resources.hpp opcodes/dxil/dxil_resources.cpp
        opcodes/dxil/dxil_compute.hpp opcodes/dxil/dxil_compute.cpp
        opcodes/dxil/dxil_arithmetic.hpp opcodes/dxil/dxil_arithmetic.cpp
        opcodes/dxil/dxil_pixel_ops.hpp opcodes/dxil/dxil_pixel_ops.cpp
        opcodes/dxil/dxil_geometry.hpp opcodes/dxil/dxil_geometry.cpp
        opcodes/dxil/dxil_tessellation.hpp opcodes/dxil/dxil_tessellation.cpp
        opcodes/dxil/dxil_waveops.hpp opcodes/dxil/dxil_waveops.cpp
        opcodes/dxil/dxil_sampling.hpp opcodes/dxil/dxil_sampling.cpp
        opcodes/dxil/dxil_buffer.hpp opcodes/dxil/dxil_buffer.cpp
        opcodes/dxil/dxil_ray_tracing.hpp opcodes/dxil/dxil_ray_tracing.cpp
        opcodes/dxil/dxil_mesh.hpp opcodes/dxil/dxil_mesh.cpp
        opcodes/dxil/dxil_workgraph.hpp opcodes/dxil/dxil_workgraph.cpp
        opcodes/dxil/dxil_ags.hpp opcodes/dxil/dxil_ags.cpp
        opcodes/dxil/dxil_nvapi.hpp opcodes/dxil/dxil_nvapi.cpp
        opcodes/opcodes_llvm_builtins.hpp opcodes/opcodes_llvm_builtins.cpp
        opcodes/opcodes_dxil_builtins.hpp opcodes/opcodes_dxil_builtins.cpp)
set_target_properties(dxil-converter PROPERTIES POSITION_INDEPENDENT_CODE ON)
target_include_directories(dxil-converter PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})
target_compile_options(dxil-converter PRIVATE ${DXIL_SPV_CXX_FLAGS})
target_link_libraries(dxil-converter PRIVATE dxil-debug external::llvm dxil-utils)

target_link_libraries(dxil-converter PUBLIC spirv-module)
target_link_libraries(spirv-module PRIVATE dxil-converter)

add_library(dxil-spirv-c-shared SHARED dxil_spirv_c.h dxil_spirv_c.cpp)
target_include_directories(dxil-spirv-c-shared
        PUBLIC
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>
        $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}/dxil-spirv>)
target_link_libraries(dxil-spirv-c-shared PRIVATE dxil-debug dxil-converter external::llvm dxil-utils)

target_compile_options(dxil-spirv-c-shared PRIVATE ${DXIL_SPV_CXX_FLAGS})
target_compile_definitions(dxil-spirv-c-shared PRIVATE DXIL_SPV_EXPORT_SYMBOLS)
set_target_properties(dxil-spirv-c-shared PROPERTIES PUBLIC_HEADERS dxil_spirv_c.h)

if (WIN32 AND CMAKE_COMPILER_IS_GNUCXX)
    target_link_libraries(dxil-spirv-c-shared PRIVATE -static gcc stdc++ winpthread)
endif()

# If we're linking in full LLVM statically, ensure we don't export all LLVM symbols.
if (NOT MSVC AND DXIL_SPIRV_NATIVE_LLVM)
    set_target_properties(dxil-spirv-c-shared PROPERTIES LINK_FLAGS "-Wl,--version-script ${CMAKE_CURRENT_SOURCE_DIR}/link.T")
endif()

add_library(dxil-spirv-c-static STATIC dxil_spirv_c.h dxil_spirv_c.cpp)
target_include_directories(dxil-spirv-c-static
        PUBLIC
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>
        $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}/dxil-spirv>)
target_link_libraries(dxil-spirv-c-static PRIVATE dxil-debug dxil-converter external::llvm dxil-utils)

target_compile_options(dxil-spirv-c-static PRIVATE ${DXIL_SPV_CXX_FLAGS})
set_target_properties(dxil-spirv-c-static PROPERTIES PUBLIC_HEADERS dxil_spirv_c.h)
set_target_properties(dxil-spirv-c-static PROPERTIES POSITION_INDEPENDENT_CODE ON)

if (DXIL_SPIRV_CLI OR DXIL_SPIRV_MISC_CLI)
    add_library(cli-parser STATIC
            third_party/cli_parser/cli_parser.hpp
            third_party/cli_parser/cli_parser.cpp)
    target_include_directories(cli-parser PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/third_party/cli_parser)
    target_link_libraries(cli-parser PUBLIC dxil-debug)
    target_compile_options(cli-parser PRIVATE ${DXIL_SPV_CXX_FLAGS})
endif()

if (DXIL_SPIRV_CLI)
    add_executable(dxil-spirv dxil_spirv.cpp)
    add_executable(dxil-extract dxil_extract.cpp)
    target_link_libraries(dxil-spirv PRIVATE dxil-spirv-c-shared cli-parser SPIRV-Tools-static spirv-cross-c dxil-debug)
    target_compile_options(dxil-spirv PRIVATE ${DXIL_SPV_CXX_FLAGS})
    target_link_libraries(dxil-extract PRIVATE dxil-spirv-c-shared cli-parser external::llvm)
    target_compile_options(dxil-extract PRIVATE ${DXIL_SPV_CXX_FLAGS})

    if (WIN32 AND CMAKE_COMPILER_IS_GNUCXX)
        target_link_libraries(dxil-spirv PRIVATE -static gcc stdc++ winpthread)
        target_link_libraries(dxil-extract PRIVATE -static gcc stdc++ winpthread)
    endif()

    if (NOT DXIL_SPV_NATIVE_LLVM)
        add_executable(dxbc-spirv-sandbox dxbc_spirv_sandbox.cpp)
        target_link_libraries(dxbc-spirv-sandbox PRIVATE
                dxil-utils dxil-debug llvm-bc dxil-converter
                dxbc-spirv dxbc-spirv-test
                spirv-cross-c SPIRV-Tools-static)
    endif()
endif()

set(DXIL_SPV_VERSION_MAJOR 2)
set(DXIL_SPV_VERSION_MINOR 82)
set(DXIL_SPV_VERSION_PATCH 0)
set(DXIL_SPV_VERSION ${DXIL_SPV_VERSION_MAJOR}.${DXIL_SPV_VERSION_MINOR}.${DXIL_SPV_VERSION_PATCH})
set_target_properties(dxil-spirv-c-shared PROPERTIES
        VERSION ${DXIL_SPV_VERSION}
        SOVERSION ${DXIL_SPV_VERSION_MAJOR})

set(DXIL_SPV_INSTALL_LIB_DIR ${CMAKE_INSTALL_PREFIX}/${CMAKE_INSTALL_LIBDIR})
set(DXIL_SPV_INSTALL_INC_DIR ${CMAKE_INSTALL_PREFIX}/${CMAKE_INSTALL_INCLUDEDIR}/dxil-spirv)
configure_file(${CMAKE_CURRENT_SOURCE_DIR}/pkg-config/dxil-spirv-c-shared.pc.in
               ${CMAKE_CURRENT_BINARY_DIR}/dxil-spirv-c-shared.pc @ONLY)
install(FILES ${CMAKE_CURRENT_BINARY_DIR}/dxil-spirv-c-shared.pc DESTINATION ${CMAKE_INSTALL_PREFIX}/${CMAKE_INSTALL_DATAROOTDIR}/pkgconfig)

if (DXIL_SPIRV_CLI)
    install(TARGETS dxil-spirv RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR})
    install(TARGETS dxil-extract RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR})
endif()
install(FILES ${CMAKE_CURRENT_SOURCE_DIR}/dxil_spirv_c.h DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/dxil-spirv)
install(TARGETS dxil-spirv-c-shared
        EXPORT dxil_spirv_c_sharedConfig
        RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
        LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR}
        ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
        PUBLIC_HEADER DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/dxil-spirv)
install(EXPORT dxil_spirv_c_sharedConfig DESTINATION ${CMAKE_INSTALL_DATAROOTDIR}/dxil_spirv_c_shared/cmake)

if (DXIL_SPV_MISC_CLI OR (DXIL_SPIRV_TESTS AND DXIL_SPIRV_CLI))
    target_compile_definitions(dxil-converter PUBLIC DXIL_SPIRV_DEBUG_DUMPING)
    target_compile_definitions(spirv-module PRIVATE DXIL_SPIRV_DEBUG_DUMPING)
    add_subdirectory(misc)
endif()

if (DXIL_SPIRV_TESTS)
    enable_testing()
    add_executable(dxbc-spirv-unit-test subprojects/dxbc-spirv/tests/test_main.cpp)
    target_link_libraries(dxbc-spirv-unit-test PRIVATE dxbc-spirv-test)
    add_test(NAME dxbc-spirv-unit COMMAND dxbc-spirv-unit-test)
    add_executable(phi-lifetime-test misc/phi_lifetime_test.cpp)
    target_link_libraries(phi-lifetime-test PRIVATE dxil-converter dxil-utils SPIRV-Tools-opt SPIRV-Tools-static)
    target_compile_options(phi-lifetime-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
    add_test(NAME phi-lifetime COMMAND phi-lifetime-test)
    add_executable(sampled-image-rematerialization-test misc/sampled_image_rematerialization_test.cpp)
    target_link_libraries(sampled-image-rematerialization-test PRIVATE dxil-converter dxil-utils SPIRV-Tools-static)
    target_compile_options(sampled-image-rematerialization-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
    add_test(NAME sampled-image-rematerialization COMMAND sampled-image-rematerialization-test)
    if (TARGET structurize-test)
        function(add_structurize_test name status output)
            add_test(NAME structurize-${name} COMMAND ${CMAKE_COMMAND}
                    "-DPROGRAM=$<TARGET_FILE:structurize-test>"
                    "-DINPUT=${CMAKE_CURRENT_SOURCE_DIR}/misc/structurize/${name}.cfg"
                    "-DEXPECTED_STATUS=${status}" "-DEXPECTED_OUTPUT=${output}"
                    -P ${CMAKE_CURRENT_SOURCE_DIR}/misc/structurize/check.cmake)
        endfunction()
        add_structurize_test(valid 0 "OpMemoryModel")
        # The new emitter supplies incoming values after collecting all predecessors.
        add_structurize_test(entry-phi 0 "OpMemoryModel")
        add_structurize_test(missing 1 "Failed to open input file")
        # The structurizer preserves simple switches with distinct case values.
        add_structurize_test(switch 0 "case 1u:.*case 2u:")
    endif()
    add_executable(bitcode-decoder-test misc/bitcode_decoder_test.cpp)
    target_link_libraries(bitcode-decoder-test PRIVATE bc-decoder dxil-utils)
    add_test(NAME bitcode-decoder COMMAND bitcode-decoder-test)
    add_executable(thread-local-allocator-test misc/thread_local_allocator_test.cpp)
    target_include_directories(thread-local-allocator-test PRIVATE util)
    target_link_libraries(thread-local-allocator-test PRIVATE Threads::Threads)
    add_test(NAME thread-local-allocator COMMAND thread-local-allocator-test)
    add_executable(dxbc-ir-cache-test misc/dxbc_ir_cache_test.cpp)
    target_compile_features(dxbc-ir-cache-test PRIVATE cxx_std_17)
    target_link_libraries(dxbc-ir-cache-test PRIVATE llvm-bc dxbc-spirv Threads::Threads)
    target_compile_options(dxbc-ir-cache-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
    add_test(NAME dxbc-ir-cache COMMAND dxbc-ir-cache-test)
    set_tests_properties(dxbc-ir-cache PROPERTIES TIMEOUT 30)
    if (NOT DXIL_SPIRV_NATIVE_LLVM)
        add_executable(ags-float-conversion-test misc/ags_float_conversion_test.cpp)
        target_link_libraries(ags-float-conversion-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(ags-float-conversion-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME ags-float-conversion COMMAND ags-float-conversion-test)
        add_executable(ags-matrix-operand-test misc/ags_matrix_operand_test.cpp)
        target_link_libraries(ags-matrix-operand-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(ags-matrix-operand-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME ags-matrix-operand COMMAND ags-matrix-operand-test)
        add_executable(nvapi-codegen-test misc/nvapi_codegen_test.cpp)
        target_link_libraries(nvapi-codegen-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(nvapi-codegen-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME nvapi-codegen COMMAND nvapi-codegen-test)
        add_executable(dxbc-codegen-test misc/dxbc_codegen_test.cpp)
        target_link_libraries(dxbc-codegen-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug dxbc-spirv-test SPIRV-Tools-static)
        target_compile_options(dxbc-codegen-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME dxbc-codegen COMMAND dxbc-codegen-test)
        add_executable(fma-codegen-test misc/fma_codegen_test.cpp)
        target_link_libraries(fma-codegen-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(fma-codegen-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME fma-codegen COMMAND fma-codegen-test)
        add_executable(robust-function-call-test misc/robust_function_call_test.cpp)
        target_link_libraries(robust-function-call-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug SPIRV-Tools-static)
        target_compile_options(robust-function-call-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME robust-function-call COMMAND robust-function-call-test)
        add_executable(alloca-cbv-test misc/alloca_cbv_test.cpp)
        target_link_libraries(alloca-cbv-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(alloca-cbv-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME alloca-cbv COMMAND alloca-cbv-test)
        add_executable(raw-buffer-address-test misc/raw_buffer_address_test.cpp)
        target_link_libraries(raw-buffer-address-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(raw-buffer-address-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME raw-buffer-address COMMAND raw-buffer-address-test)
        add_executable(uav-coherence-test misc/uav_coherence_test.cpp)
        target_link_libraries(uav-coherence-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug SPIRV-Tools-static)
        target_compile_options(uav-coherence-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME uav-coherence COMMAND uav-coherence-test)
        add_executable(raw-buffer-alignment-test misc/raw_buffer_alignment_test.cpp)
        target_link_libraries(raw-buffer-alignment-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(raw-buffer-alignment-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME raw-buffer-alignment COMMAND raw-buffer-alignment-test)
        add_executable(resource-descriptor-index-test misc/resource_descriptor_index_test.cpp)
        target_link_libraries(resource-descriptor-index-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(resource-descriptor-index-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME resource-descriptor-index COMMAND resource-descriptor-index-test)
        add_executable(wave-codegen-test misc/wave_codegen_test.cpp)
        target_link_libraries(wave-codegen-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(wave-codegen-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME wave-codegen COMMAND wave-codegen-test)
        add_executable(bit-scan-test misc/bit_scan_test.cpp)
        target_link_libraries(bit-scan-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(bit-scan-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME bit-scan COMMAND bit-scan-test)
        add_executable(min-precision-cast-test misc/min_precision_cast_test.cpp)
        target_link_libraries(min-precision-cast-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(min-precision-cast-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME min-precision-cast COMMAND min-precision-cast-test)
        add_executable(exp-log-codegen-test misc/exp_log_codegen_test.cpp)
        target_link_libraries(exp-log-codegen-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(exp-log-codegen-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME exp-log-codegen COMMAND exp-log-codegen-test)
        add_executable(sqrt-analysis-test misc/sqrt_analysis_test.cpp)
        target_link_libraries(sqrt-analysis-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(sqrt-analysis-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME sqrt-analysis COMMAND sqrt-analysis-test)
        set_tests_properties(sqrt-analysis PROPERTIES TIMEOUT 10)
        add_executable(texture-derivative-test misc/texture_derivative_test.cpp)
        target_link_libraries(texture-derivative-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(texture-derivative-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME texture-derivative COMMAND texture-derivative-test)
        add_executable(lod-clamp-test misc/lod_clamp_test.cpp)
        target_link_libraries(lod-clamp-test PRIVATE dxil-converter external::llvm dxil-utils dxil-debug)
        target_compile_options(lod-clamp-test PRIVATE ${DXIL_SPV_CXX_FLAGS})
        add_test(NAME lod-clamp COMMAND lod-clamp-test)
    endif()
endif()
