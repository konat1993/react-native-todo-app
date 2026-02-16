import { useTheme } from "@/hooks";
import { Button, Text, View } from "react-native";

export default function Settings() {
	const { toggleDarkMode } = useTheme();

	return (
		<View>
			<Text style={{ marginBottom: 100 }}>
				Settings screen.
			</Text>
			<Button
				title="Toggle Dark Mode"
				onPress={toggleDarkMode}
			/>
		</View>
	);
}
