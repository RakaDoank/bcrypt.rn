import {
	Metadata,
} from "@example/app/metadata"

import type {
	ExpoConfig,
} from "expo/config"

export default {

	name: Metadata.appName,
	slug: "posbox",
	scheme: "posbox",
	version: Metadata.version,

	icon: "./assets/react-native.png",
	orientation: "default",
	userInterfaceStyle: "automatic",

	platforms: ["android", "ios"],

	android: {
		versionCode: Metadata.versionCode,
		predictiveBackGestureEnabled: false,
		package: Metadata.package,
	},

	ios: {
		supportsTablet: true,
		bundleIdentifier: Metadata.package,
	},

	plugins: [
		[
			"expo-splash-screen",
			{
				image: "./assets/splash-icon.png",
				imageWidth: 200,
				resizeMode: "contain",
				backgroundColor: "#ffffff",
				dark: {
					backgroundColor: "#000000",
				},
			},
		],
	],

	experiments: {
		autolinkingModuleResolution: true,
		reactCompiler: true,
	},

} satisfies ExpoConfig
