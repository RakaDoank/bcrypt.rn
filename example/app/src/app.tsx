import {
	View,
	type ViewProps,
} from "react-native"

import {
	CarbonReactNative,
	CarbonStyleSheet,
	ToastProvider,
} from "@audira/carbon-react-native"

import {
	SafeAreaProvider,
} from "react-native-safe-area-context"

import {
	Content,
} from "./_content"

export function App() {

	return (
		<SafeAreaProvider>
			<CarbonReactNative>
				<ToastProvider>
					<BgView>
						<Content/>
					</BgView>
				</ToastProvider>
			</CarbonReactNative>
		</SafeAreaProvider>
	)

}

const
	carbonStyleSheet =
		CarbonStyleSheet.create({
			bgView: {
				backgroundColor: CarbonStyleSheet.color.background,
			},
		})

interface BgViewProps extends ViewProps {
}
function BgView({
	style,
	...props
}: BgViewProps) {

	CarbonStyleSheet.use()

	return (
		<View
			{ ...props }
			style={ [
				CarbonStyleSheet.g.flex_auto,
				carbonStyleSheet.bgView,
				style,
			] }
		/>
	)

}
