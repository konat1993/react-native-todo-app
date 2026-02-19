import { useTheme } from "@/hooks";
import { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useMemo } from "react";
import { Platform, StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabsLayout() {
  const { colors } = useTheme();
  const styles = useMemo(() => createTabsLayoutStyles(colors), [colors]);

  return (
    <>
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={[styles.safeArea]} edges={["top"]}>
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
      </SafeAreaView>
    </>
  );
}

const createTabsLayoutStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.surface,
    },
  });
