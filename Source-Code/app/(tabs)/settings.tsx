import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Button, Card, ScreenContainer } from '@/components';
import { useAppStore } from '@/store';
import type { ThemeMode } from '@/theme';

const THEME_OPTIONS: { mode: ThemeMode; label: string }[] = [
  { mode: 'system', label: 'System' },
  { mode: 'light', label: 'Light' },
  { mode: 'dark', label: 'Dark' },
];

export default function SettingsScreen() {
  const settings = useAppStore((state) => state.settings);
  const updateSetting = useAppStore((state) => state.updateSetting);
  const setLocked = useAppStore((state) => state.setLocked);

  const handleToggleLock = async () => {
    const next = !settings.lockEnabled;
    await updateSetting('lockEnabled', next);
  };

  const handlePreviewLock = () => {
    setLocked(true);
    router.replace('/(auth)/lock');
  };

  return (
    <ScreenContainer>
      <Card elevated style={styles.section}>
        <AppText variant="heading">Appearance</AppText>
        <AppText variant="bodySmall" tone="secondary">
          Persisted in local SQLite settings table.
        </AppText>
        <View style={styles.buttonRow}>
          {THEME_OPTIONS.map((option) => (
            <Button
              key={option.mode}
              label={option.label}
              variant={settings.themeMode === option.mode ? 'primary' : 'secondary'}
              onPress={() => void updateSetting('themeMode', option.mode)}
              style={styles.flexButton}
            />
          ))}
        </View>
      </Card>

      <Card elevated style={styles.section}>
        <AppText variant="heading">Security Preview</AppText>
        <AppText variant="bodySmall" tone="secondary">
          Route guard: {settings.lockEnabled ? 'Enabled on launch' : 'Disabled'}. Full PIN and
          biometric verification ship in Stage 9.
        </AppText>
        <Button
          label={settings.lockEnabled ? 'Disable Launch Lock' : 'Enable Launch Lock'}
          variant="secondary"
          onPress={() => void handleToggleLock()}
        />
        <Button label="Preview Lock Screen" variant="ghost" onPress={handlePreviewLock} />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  flexButton: {
    flex: 1,
  },
});
