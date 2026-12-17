import {
	View,
} from "react-native"

import {
	Button,
	CarbonStyleSheet,
	TextInput,
} from "@audira/carbon-react-native"

import type {
	FormItemInputProps,
} from "./form-item-input-props"

export function FormItemInput({
	textInput,
	button,
	style,
	...props
}: FormItemInputProps) {

	return (
		<View
			{ ...props }
			style={ [
				CarbonStyleSheet.g.gap_y_04,
				style,
			] }
		>
			<TextInput { ...textInput }/>

			{ !!button && (
				<Button.Primary
					{ ...button }
					style={ [
						CarbonStyleSheet.g.self_end,
						button.style,
					] }
				/>
			) }
		</View>
	)

}
