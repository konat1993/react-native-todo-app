import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";

export type StatCardVariant = "primary" | "success" | "warning";

export interface StatCardProps {
  label: string;
  value: number;
  icon: ComponentProps<typeof Ionicons>["name"];
  variant: StatCardVariant;
}
