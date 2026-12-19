/**
 * @type {import("@react-native-community/cli-types").Config}
 * @see {@link https://github.com/react-native-community/cli/blob/main/docs/configuration.md}
 * @see {@link https://github.com/react-native-community/cli/blob/main/docs/autolinking.md#how-can-i-autolink-a-local-library}
 */
module.exports = {
	dependencies: {
		"react-native-macos": {
			platforms: {
				android: null,
				ios: null,
			},
		},
	},
}
