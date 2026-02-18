import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { StyleProp, TextStyle, ViewStyle } from "react-native";

export type EditActionProps = {
  onPress: () => void;
  bgColor: [string, string];
  label?: string;
  ionIconName: ComponentProps<typeof Ionicons>["name"];
  bgStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
  disabled?: boolean;
};
