import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";

export interface SettingsSwitchItemProps {
  variant: "primary" | "success" | "warning";
  iconName: ComponentProps<typeof Ionicons>["name"];
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}
