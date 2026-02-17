import { useTheme } from "@/hooks";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform, StatusBar } from "react-native";

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <>
      <StatusBar barStyle={colors.statusBarStyle} />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.text,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopWidth: 1,
            borderTopColor: colors.border,
            height: Platform.OS === "ios" ? 70 : 100,
            paddingTop: Platform.OS === "ios" ? 10 : 0,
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
              return <Ionicons name="flash-outline" size={size} color={color} />;
            },
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
            tabBarIcon: ({ color, size }) => {
              return <Ionicons name="settings-outline" size={size} color={color} />;
            },
          }}
        />
      </Tabs>
    </>
  );
}
