import { api } from "@/convex/_generated/api";
import { useTheme } from "@/hooks";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { createDangerZoneStyles } from "./DangerZone.styles";

export const DangerZone = () => {
  const { colors } = useTheme();
  const styles = useMemo(() => createDangerZoneStyles(colors), [colors]);

  const [isDeleting, setIsDeleting] = useState(false);

  const todos = useQuery(api.todos.getTodos);
  const deleteAllTodos = useMutation(api.todos.deleteAllTodos);
  const hasTodos = (todos?.length ?? 0) > 0;
  const isDisabled = !hasTodos || isDeleting;

  const handleResetApp = () => {
    Alert.alert("Reset App", "⚠️ This will delete ALL your todos permanently. This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete All",
        style: "destructive",
        onPress: async () => {
          setIsDeleting(true);
          try {
            const result = await deleteAllTodos();
            Alert.alert(
              "App Reset",
              `Successfully deleted ${result.deletedCount} todo${result.deletedCount === 1 ? "" : "s"}. Your app has been reset.`,
            );
          } catch (err) {
            console.error("Error deleting all todos", err);
            Alert.alert("Error", "Failed to reset app");
          } finally {
            setIsDeleting(false);
          }
        },
      },
    ]);
  };

  return (
    <LinearGradient colors={colors.gradients.surface} style={styles.section}>
      <Text style={styles.sectionTitleDanger}>Danger Zone</Text>

      <TouchableOpacity
        style={[styles.actionButton, isDisabled && styles.actionButtonDisabled]}
        onPress={!isDisabled ? handleResetApp : undefined}
        activeOpacity={0.7}
        disabled={isDisabled}
        accessibilityState={{ disabled: isDisabled, busy: isDeleting }}
        accessibilityLabel={isDeleting ? "Resetting app…" : "Reset App"}
      >
        <View style={styles.actionLeft}>
          <LinearGradient
            colors={colors.gradients.danger}
            style={[styles.actionIcon, isDisabled && styles.actionIconDisabled]}
          >
            <Ionicons name="trash" size={18} color="#fff" />
          </LinearGradient>
          <Text style={!isDisabled ? styles.actionTextDanger : styles.actionTextDangerDisabled}>Reset App</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </TouchableOpacity>
    </LinearGradient>
  );
};
