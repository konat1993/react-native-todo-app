import { SettingsSection, SettingsSwitchItem } from "@/components";
import { useTheme } from "@/hooks";
import { useState } from "react";

export const PreferencesSettings = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);

  return (
    <SettingsSection title="Preferences" gap={0}>
      <SettingsSwitchItem
        variant="primary"
        iconName="moon-outline"
        label={`Theme mode (${isDarkMode ? "Dark" : "Light"})`}
        value={isDarkMode}
        onValueChange={toggleDarkMode}
      />

      <SettingsSwitchItem
        variant="warning"
        iconName="notifications-outline"
        label="Notifications"
        value={notificationsEnabled}
        onValueChange={setNotificationsEnabled}
      />

      <SettingsSwitchItem
        variant="success"
        iconName="sync-outline"
        label="Auto Sync"
        value={autoSyncEnabled}
        onValueChange={setAutoSyncEnabled}
      />
    </SettingsSection>
  );
};
