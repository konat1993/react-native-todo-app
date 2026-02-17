import { useTheme } from "@/hooks";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo } from "react";
import { Text, View } from "react-native";
import { createEmptyStateStyles } from "./EmptyState.styles";

export const EmptyState = () => {
  const { colors } = useTheme();

  const styles = useMemo(() => createEmptyStateStyles(colors), [colors]);

  return (
    <View style={styles.emptyContainer}>
      <LinearGradient colors={colors.gradients.empty} style={styles.emptyIconContainer}>
        <Ionicons name="clipboard-outline" size={60} color={colors.textMuted} />
      </LinearGradient>
      <Text style={styles.emptyText}>No todos yet!</Text>
      <Text style={styles.emptySubtext}>Add your first todo above to get started</Text>
    </View>
  );
};
