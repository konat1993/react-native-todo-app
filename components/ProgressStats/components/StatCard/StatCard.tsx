import { useTheme } from "@/hooks";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo } from "react";
import { Text, View } from "react-native";
import type { StatCardProps } from "./StatCard.types";
import { createStatCardStyles } from "./StatCard.styles";

export const StatCard = ({ label, value, icon, variant }: StatCardProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createStatCardStyles(colors), [colors]);
  const borderColor = colors[variant];
  const gradient = colors.gradients[variant];

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={[styles.card, { borderLeftColor: borderColor }]}
    >
      <View style={styles.iconContainer}>
        <LinearGradient colors={gradient} style={styles.icon}>
          <Ionicons name={icon} size={20} color="#fff" />
        </LinearGradient>
      </View>
      <View>
        <Text style={styles.number}>{value}</Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </LinearGradient>
  );
};
