/**
 * @type {import("@react-native-community/cli-types").UserDependencyConfig}
 */
const config = {
	dependency: {
		platforms: {
			android: {
				// our CMake project name
				cxxModuleCMakeListsModuleName: "bcrypt_rn",

				// relative from android directory
				cxxModuleCMakeListsPath: "CMakeLists.txt",

				// our header file name and class name for React Native autolinking
				cxxModuleHeaderName: "bcrypt_rn",
			},
		},
	},
}

module.exports = config
