import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createDangerZoneStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    section: {
      borderRadius: 20,
      padding: 24,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
    },
    sectionTitleDanger: {
      fontSize: 20,
      fontWeight: "700",
      marginBottom: 20,
      letterSpacing: -0.5,
      color: colors.danger,
    },
    actionButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 20,
      borderBottomWidth: 0,
    },
    actionButtonDisabled: {
      opacity: 0.5,
    },
    actionLeft: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
    actionIcon: {
      width: 36,
      height: 36,
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    actionTextDanger: {
      fontSize: 17,
      fontWeight: "600",
      color: colors.danger,
    },
    actionTextDangerDisabled: {
      fontSize: 17,
      fontWeight: "600",
      color: colors.textMuted,
    },
    actionIconDisabled: {
      opacity: 0.6,
    },
  });
