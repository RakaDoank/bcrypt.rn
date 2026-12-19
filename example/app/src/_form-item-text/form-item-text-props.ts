import type {
	ViewProps,
} from "react-native"

import type {
	Button,
} from "@audira/carbon-react-native"

import type {
	FormItemTextRef,
} from "./form-item-text-ref"

export interface FormItemTextProps extends Omit<ViewProps, "children"> {
	label: string,
	defaultText: string,
	buttonPrimary?: Omit<Button.PrimaryProps, "onPress" | "InlineLoading"> & {
		onPress?: () => Promise<void>,
	},
	buttonSecondary?: Omit<Button.SecondaryProps, "onPress" | "InlineLoading"> & {
		onPress?: () => Promise<void>,
	},
	ref?: React.Ref<FormItemTextRef>,
}
