import { useTheme } from "@/hooks";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo } from "react";
import { TouchableOpacity } from "react-native";
import { createCompletedCheckboxStyles } from "./CompletedCheckbox.styles";
import { CompletedCheckboxProps } from "./CompletedCheckbox.types";

export const CompletedCheckbox = ({ item, onToggle }: CompletedCheckboxProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createCompletedCheckboxStyles(colors), [colors]);

  return (
    <TouchableOpacity
      style={styles.checkbox}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel="Toggle todo"
      onPress={() => onToggle(item._id)}
    >
      <LinearGradient
        colors={item.isCompleted ? colors.gradients.success : colors.gradients.muted}
        style={[styles.checkboxInner, { borderColor: item.isCompleted ? "transparent" : colors.border }]}
      >
        {item.isCompleted && <Ionicons name="checkmark" size={18} color="#fff" />}
      </LinearGradient>
    </TouchableOpacity>
  );
};
