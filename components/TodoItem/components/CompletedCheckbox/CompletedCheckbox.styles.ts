import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createCompletedCheckboxStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    checkbox: {
      marginRight: 16,
      marginTop: 2,
    },
    checkboxInner: {
      width: 32,
      height: 32,
      borderRadius: 16,
      borderWidth: 2,
      justifyContent: "center",
      alignItems: "center",
    },
  });
