/**
 * @type {import("@react-native-community/cli-types").UserDependencyConfig}
 */
const config = {
	dependency: {
		platforms: {
			android: {
				// cmakeListsPath: "build/generated/source/codegen/jni/CMakeLists.txt",
				// cmakeListsPath: "CMakeLists.txt",

				// our CMake project name
				cxxModuleCMakeListsModuleName: "bcrypt_rn",

				// relative from android directory
				cxxModuleCMakeListsPath: "CMakeLists.txt",

				// our header file name for React Native autolinking
				cxxModuleHeaderName: "bcrypt_rn",
			},
		},
	},
}

module.exports = config
