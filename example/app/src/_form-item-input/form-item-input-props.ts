import type {
	ViewProps,
} from "react-native"

import type {
	Button,
	TextInputProps,
} from "@audira/carbon-react-native"

import type {
	FormItemInputRef,
} from "./form-item-input-ref"

export interface FormItemInputProps extends Omit<ViewProps, "children"> {
	textInput: Omit<TextInputProps, "helperText"> & {
		defaultHelperText?: string,
	},
	buttonPrimary?: Omit<Button.PrimaryProps, "onPress" | "InlineLoading"> & {
		onPress?: () => Promise<void>,
	},
	buttonSecondary?: Omit<Button.SecondaryProps, "onPress" | "InlineLoading"> & {
		onPress?: () => Promise<void>,
	},
	ref?: React.Ref<FormItemInputRef>,
}
