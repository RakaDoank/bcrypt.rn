project(bcrypt_rn)
cmake_minimum_required(VERSION 3.14.0)

set(CMAKE_VERBOSE_MAKEFILE ON)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

set(LIB_ANDROID_DIR "${CMAKE_CURRENT_SOURCE_DIR}")
set(LIB_ANDROID_GENERATED_JNI_DIR ${LIB_ANDROID_DIR}/build/generated/source/codegen/jni)
set(LIB_CODEGEN_SPEC_NAME "BcryptRNSpecs")

find_package(ReactAndroid REQUIRED CONFIG)
find_package(fbjni REQUIRED CONFIG)

file(
	GLOB_RECURSE
	LIB_SHARED_SRCS
	RELATIVE
	${CMAKE_CURRENT_SOURCE_DIR}
	"../*.cpp"
	"../*.cc"
)

# Codegen source files
file(
	GLOB_RECURSE
	LIB_CODEGEN_SRCS
	CONFIGURE_DEPENDS
	${LIB_ANDROID_GENERATED_JNI_DIR}/*.cpp
	${LIB_ANDROID_GENERATED_JNI_DIR}/**/*.cpp
)

add_library(
	${PROJECT_NAME}
	STATIC
	${LIB_SHARED_SRCS}
	${LIB_CODEGEN_SRCS}
)
 
target_include_directories(
	${PROJECT_NAME}
	PUBLIC
	"${CMAKE_CURRENT_SOURCE_DIR}/../cpp"
	"${LIB_ANDROID_GENERATED_JNI_DIR}"
	"${LIB_ANDROID_GENERATED_JNI_DIR}/react/renderer/components/${LIB_CODEGEN_SPEC_NAME}"
)

target_link_libraries(
	${PROJECT_NAME}
	ReactAndroid::reactnative
	ReactAndroid::jsi
	fbjni::fbjni
	react_codegen_BcryptRNSpecs
	android
	log
)
