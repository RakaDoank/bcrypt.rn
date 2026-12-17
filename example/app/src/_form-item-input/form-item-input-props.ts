import type {
	ViewProps,
} from "react-native"

import type {
	Button,
	TextInputProps,
} from "@audira/carbon-react-native"

export interface FormItemInputProps extends Omit<ViewProps, "children"> {
	textInput: TextInputProps,
	button?: Omit<Button.PrimaryProps, "onPress"> & {
		onPress?: () => Promise<void>,
	},
}
