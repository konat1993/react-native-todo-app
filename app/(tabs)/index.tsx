import { Header, TodoInput } from "@/components";
import { useTheme } from "@/hooks";
import { createHomeStyles } from "@/styles/home.styles";
import { LinearGradient } from "expo-linear-gradient";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { colors, toggleDarkMode } = useTheme();

  const styles = createHomeStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Header />
        <TodoInput />

        <TouchableOpacity onPress={toggleDarkMode} accessibilityRole="button" accessibilityLabel="Toggle dark mode">
          <Text>Toggle mode</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
}
