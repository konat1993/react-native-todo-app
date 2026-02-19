import { useTheme } from "@/hooks";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo } from "react";
import { Text, View } from "react-native";
import { createSettingsSectionStyles } from "./SettingsSection.styles";
import type { SettingsSectionProps } from "./SettingsSection.types";

export const SettingsSection = ({ title, children, gap }: SettingsSectionProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createSettingsSectionStyles(colors), [colors]);

  return (
    <LinearGradient colors={colors.gradients.surface} style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={[styles.childrenContainer, gap !== undefined ? { gap } : undefined]}>{children}</View>
    </LinearGradient>
  );
};
