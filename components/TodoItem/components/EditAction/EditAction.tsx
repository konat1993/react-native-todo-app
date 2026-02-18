import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Text, TouchableOpacity } from "react-native";
import { EditActionProps } from "./EditAction.types";

export const EditAction = ({
  onPress,
  bgColor,
  label,
  ionIconName,
  bgStyle,
  textStyle,
  accessibilityLabel: accessibilityLabelProp,
  disabled,
}: EditActionProps) => {
  const accessibilityLabel = accessibilityLabelProp ?? (label ? label : ionIconName);

  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      style={disabled ? { opacity: 0.3 } : {}}
    >
      <LinearGradient colors={bgColor} {...(bgStyle ? { style: bgStyle } : {})}>
        <Ionicons name={ionIconName} size={14} color="#fff" />
        {label && <Text {...(textStyle ? { style: textStyle } : {})}>{label}</Text>}
      </LinearGradient>
    </TouchableOpacity>
  );
};
