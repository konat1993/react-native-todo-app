import { useTheme } from "@/hooks";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo } from "react";
import { Switch, Text, View } from "react-native";
import type { SettingsSwitchItemProps } from "./SettingsSwitchItem.types";
import { createSettingsSwitchItemStyles } from "./SettingsSwitchItem.styles";

export const SettingsSwitchItem = ({ variant, iconName, label, value, onValueChange }: SettingsSwitchItemProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createSettingsSwitchItemStyles(colors), [colors]);

  return (
    <View style={styles.item}>
      <View style={styles.left}>
        <LinearGradient colors={colors.gradients[variant]} style={styles.icon}>
          <Ionicons name={iconName} size={20} color="#fff" />
        </LinearGradient>
        <Text style={styles.text}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        thumbColor="#fff"
        trackColor={{ true: colors[variant], false: colors.textMuted }}
        ios_backgroundColor={colors.textMuted}
      />
    </View>
  );
};
