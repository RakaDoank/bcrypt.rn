import {
	ScrollView,
	View,
} from "react-native"

import {
	CarbonStyleSheet,
} from "@audira/carbon-react-native"

import {
	useSafeAreaInsets,
} from "react-native-safe-area-context"

import {
	FormItemInput,
} from "./_form-item-input"

export function Content() {

	const
		safeAreaInsets =
			useSafeAreaInsets()

	return (
		<ScrollView
			style={ [
				CarbonStyleSheet.g.flex_1,
			] }
			contentContainerStyle={ [
				{
					paddingTop: safeAreaInsets.top,
					paddingRight: safeAreaInsets.right,
					paddingBottom: safeAreaInsets.bottom,
					paddingLeft: safeAreaInsets.left,
				},
			] }
		>
			<View
				style={ [
					CarbonStyleSheet.g.w_full,
					CarbonStyleSheet.g.max_w_medium,
					CarbonStyleSheet.g.self_center,
					CarbonStyleSheet.g.gap_y_06,
				] }
			>
				<FormItemInput
					textInput={{
						label: "Salt",
					}}
				/>

				<FormItemInput
					textInput={{
						label: "Rounds",
						keyboardType: "numeric",
					}}
				/>
			</View>
		</ScrollView>
	)

}
