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
	FormHelperText,
	InlineLoading,
	Text,
} from "@audira/carbon-react-native"

import type {
	FormItemTextProps,
} from "./form-item-text-props"

export function FormItemText({
	label,
	defaultText,
	buttonPrimary,
	buttonSecondary,
	style,
	ref,
	...props
}: FormItemTextProps) {

	const
		[text, setText] =
			useState(defaultText),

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
			setText,
		}
	}, [])

	return (
		<View
			{ ...props }
			style={ [
				CarbonStyleSheet.g.gap_y_05,
				style,
			] }
		>
			<View
				style={ [
					CarbonStyleSheet.g.gap_y_02,
				] }
			>
				<FormHelperText
					text={ label }
					textProps={{
						selectable: true,
					}}
				/>
				<Text
					type="body_01"
				>
					{ text }
				</Text>
			</View>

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
