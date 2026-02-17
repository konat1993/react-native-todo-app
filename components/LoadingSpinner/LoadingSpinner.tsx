import { useTheme } from "@/hooks";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { createLoadingSpinnerStyles } from "./LoadingSpinner.styles";

export const LoadingSpinner = () => {
  const { colors } = useTheme();

  const styles = useMemo(() => createLoadingSpinnerStyles(colors), [colors]);

  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading your todos...</Text>
      </View>
    </LinearGradient>
  );
};
