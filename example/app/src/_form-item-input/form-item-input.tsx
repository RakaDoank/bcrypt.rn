import {
	useImperativeHandle,
	useState,
} from "react"

import {
	View,
} from "react-native"

import {
	Button,
	ButtonGroup,
	CarbonStyleSheet,
	InlineLoading,
	TextInput,
} from "@audira/carbon-react-native"

import type {
	FormItemInputProps,
} from "./form-item-input-props"

export function FormItemInput({
	textInput,
	buttonPrimary,
	buttonSecondary,
	style,
	ref,
	...props
}: FormItemInputProps) {

	const
		[helperText, setHelperText] =
			useState(textInput?.defaultHelperText),

		[buttonPrimaryLoading, setButtonPrimaryLoading] =
			useState(false),

		[buttonSecondaryLoading, setButtonSecondaryLoading] =
			useState(false),

		onPressButtonPrimary =
			() => {
				if(buttonPrimary?.onPress) {
					setButtonPrimaryLoading(true)
					buttonPrimary.onPress().finally(() => {
						setButtonPrimaryLoading(false)
					})
				}
			},

		onPressButtonSecondary =
			() => {
				if(buttonSecondary?.onPress) {
					setButtonSecondaryLoading(true)
					buttonSecondary.onPress().finally(() => {
						setButtonSecondaryLoading(false)
					})
				}
			}

	useImperativeHandle(ref, () => {
		return {
			setHelperText,
		}
	}, [])

	return (
		<View
			{ ...props }
			style={ [
				CarbonStyleSheet.g.gap_y_04,
				style,
			] }
		>
			<TextInput
				{ ...textInput }
				helperText={ helperText }
			/>

			{ !!buttonPrimary?.text && !!buttonSecondary?.text ? (
				<ButtonGroup
					fluid
					button1={ (
						<Button.Secondary
							{ ...buttonSecondary }
							InlineLoading={ buttonSecondaryLoading ? InlineLoading : undefined }
							onPress={ onPressButtonSecondary }
						/>
					) }
					button2={ (
						<Button.Primary
							{ ...buttonPrimary }
							InlineLoading={ buttonPrimaryLoading ? InlineLoading : undefined }
							onPress={ onPressButtonPrimary }
						/>
					) }
				/>
			) : buttonPrimary?.text ? (
				<Button.Primary
					{ ...buttonPrimary }
					InlineLoading={ buttonPrimaryLoading ? InlineLoading : undefined }
					onPress={ onPressButtonPrimary }
					style={ [
						CarbonStyleSheet.g.self_end,
						buttonPrimary.style,
					] }
				/>
			) : !!buttonSecondary?.text && (
				<Button.Secondary
					{ ...buttonSecondary }
					InlineLoading={ buttonSecondaryLoading ? InlineLoading : undefined }
					onPress={ onPressButtonSecondary }
					style={ [
						CarbonStyleSheet.g.self_end,
						buttonSecondary.style,
					] }
				/>
			) }
		</View>
	)

}
