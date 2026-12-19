import {
	useContext,
	useRef,
} from "react"

import {
	ScrollView,
	View,
} from "react-native"

import {
	CarbonStyleSheet,
	Notification,
	ToastContext,
} from "@audira/carbon-react-native"

import * as bcryptRN from "bcrypt.rn"

import {
	useSafeAreaInsets,
} from "react-native-safe-area-context"

import {
	FormItemInput,
	type FormItemInputRef,
} from "./_form-item-input"

import {
	FormItemText,
	type FormItemTextRef,
} from "./_form-item-text"

export function Content() {

	const
		safeAreaInsets =
			useSafeAreaInsets(),

		toastContext =
			useContext(ToastContext),

		roundsText =
			useRef("10"),

		generatedSaltText =
			useRef(""),

		generatedSaltRef =
			useRef<FormItemTextRef>(null),

		password1 =
			useRef({
				text: "",
				hash: "",
			}),

		password1InputRef =
			useRef<FormItemInputRef>(null),

		password2 =
			useRef({
				text: "",
				hash: "",
			}),

		password2InputRef =
			useRef<FormItemInputRef>(null),

		compareResultRef =
			useRef<FormItemTextRef>(null)

	return (
		<ScrollView
			style={ [
				CarbonStyleSheet.g.flex_1,
				CarbonStyleSheet.g.px_05,
			] }
			contentContainerStyle={ [
				{
					paddingTop: safeAreaInsets.top + 32,
					paddingRight: safeAreaInsets.right,
					paddingBottom: safeAreaInsets.bottom + 32,
					paddingLeft: safeAreaInsets.left,
				},
			] }
		>
			<View
				style={ [
					CarbonStyleSheet.g.w_full,
					CarbonStyleSheet.g.max_w_medium,
					CarbonStyleSheet.g.self_center,
					CarbonStyleSheet.g.gap_y_08,
				] }
			>
				<FormItemInput
					textInput={{
						label: "Rounds",
						defaultValue: "10",
						keyboardType: "numeric",
						onChangeText: text => {
							roundsText.current = text
						},
					}}
				/>

				<FormItemText
					label="Generated Salt"
					defaultText="-"
					buttonPrimary={{
						text: "Generate",
						onPress: async () => {
							const rounds = Number(roundsText.current)
							try {
								const salt = await bcryptRN.genSalt(rounds, "b")
								generatedSaltText.current = salt
								generatedSaltRef.current?.setText(salt)
							} catch(err) {
								if(err instanceof Error) {
									toastContext.show(() => {
										return (
											<Notification.Toast.Error
												subtitle={ err.message }
											/>
										)
									})
								}
							}
						},
					}}
					buttonSecondary={{
						text: "GenerateSync",
						onPress: () => {
							return new Promise(resolve => {
								try {
									const salt = bcryptRN.genSaltSync(10)
									generatedSaltText.current = salt
									generatedSaltRef.current?.setText(salt)
								} catch(err) {
									if(err instanceof Error) {
										toastContext.show(() => {
											return (
												<Notification.Toast.Error
													subtitle={ err.message }
												/>
											)
										})
									}
								} finally {
									resolve()
								}
							})
						},
					}}
					ref={ generatedSaltRef }
				/>

				<FormItemInput
					textInput={{
						label: "Password 1",
						defaultHelperText: "Hashed Result: -",
						onChangeText: text => {
							password1.current.text = text
						},
					}}
					buttonPrimary={{
						text: "Hash",
						onPress: async () => {
							try {
								const hash = await bcryptRN.hash(password1.current.text, generatedSaltText.current || Number(roundsText.current))
								password1.current.hash = hash
								password1InputRef.current?.setHelperText(`Hashed Result: ${hash}`)
							} catch(err) {
								if(err instanceof Error) {
									toastContext.show(() => {
										return (
											<Notification.Toast.Error
												subtitle={ err.message }
											/>
										)
									})
								}
							}
						},
					}}
					buttonSecondary={{
						text: "HashSync",
						onPress: () => {
							return new Promise(resolve => {
								try {
									const hash = bcryptRN.hashSync(password1.current.text, generatedSaltText.current || Number(roundsText.current))
									password1.current.hash = hash
									password1InputRef.current?.setHelperText(`Hashed Result: ${hash}`)
								} catch(err) {
									if(err instanceof Error) {
										toastContext.show(() => {
											return (
												<Notification.Toast.Error
													subtitle={ err.message }
												/>
											)
										})
									}
								} finally {
									resolve()
								}
							})
						},
					}}
					ref={ password1InputRef }
				/>

				<FormItemInput
					textInput={{
						label: "Password 2",
						defaultHelperText: "Hashed Result: -",
						onChangeText: text => {
							password2.current.text = text
						},
					}}
					buttonPrimary={{
						text: "Hash",
						onPress: async () => {
							try {
								const hash = await bcryptRN.hash(password2.current.text, generatedSaltText.current || Number(roundsText.current))
								password2.current.hash = hash
								password2InputRef.current?.setHelperText(`Hashed Result: ${hash}`)
							} catch(err) {
								if(err instanceof Error) {
									toastContext.show(() => {
										return (
											<Notification.Toast.Error
												subtitle={ err.message }
											/>
										)
									})
								}
							}
						},
					}}
					buttonSecondary={{
						text: "HashSync",
						onPress: () => {
							return new Promise(resolve => {
								try {
									const hash = bcryptRN.hashSync(password2.current.text, generatedSaltText.current || Number(roundsText.current))
									password2.current.hash = hash
									password2InputRef.current?.setHelperText(`Hashed Result: ${hash}`)
								} catch(err) {
									if(err instanceof Error) {
										toastContext.show(() => {
											return (
												<Notification.Toast.Error
													subtitle={ err.message }
												/>
											)
										})
									}
								} finally {
									resolve()
								}
							})
						},
					}}
					ref={ password2InputRef }
				/>

				<FormItemText
					label="Compare Result"
					defaultText="-"
					buttonPrimary={{
						text: "Compare",
						onPress: async () => {
							const bool = await bcryptRN.compare(password1.current.text, password2.current.hash)
							compareResultRef.current?.setText(`${bool}`)
						},
					}}
					buttonSecondary={{
						text: "CompareSync",
						onPress: async () => {
							const bool = bcryptRN.compareSync(password1.current.text, password2.current.hash)
							compareResultRef.current?.setText(`${bool}`)
							return Promise.resolve()
						},
					}}
					ref={ compareResultRef }
				/>
			</View>
		</ScrollView>
	)

}
