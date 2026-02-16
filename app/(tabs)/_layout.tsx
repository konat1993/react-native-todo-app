import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform } from "react-native";

export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: "#2563eb",
				tabBarInactiveTintColor: "#666",
				tabBarStyle: {
					backgroundColor: "#1e293b",
					borderTopWidth: 1,
					borderTopColor: "rgba(0, 0, 0, 0.1)",
					height:
						Platform.OS === "ios"
							? 70
							: 100,
					paddingTop:
						Platform.OS === "ios" ? 10 : 0,
				},
				tabBarLabelStyle: {
					fontSize: 12,
					fontWeight: "600",
				},
				headerShown: false,
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "Todos",
					tabBarIcon: ({ color, size }) => {
						return (
							<Ionicons
								name="flash-outline"
								size={size}
								color={color}
							/>
						);
					},
				}}
			/>
			<Tabs.Screen
				name="settings"
				options={{
					title: "Settings",
					tabBarIcon: ({ color, size }) => {
						return (
							<Ionicons
								name="settings-outline"
								size={size}
								color={color}
							/>
						);
					},
				}}
			/>
		</Tabs>
	);
}
