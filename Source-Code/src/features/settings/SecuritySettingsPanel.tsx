import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Badge,
  Button,
  Card,
  Divider,
  ScreenContainer,
  SectionHeader,
  StatusBanner,
} from '@/components';
import { ROUTES } from '@/constants';
import { useAppStore, useSettings } from '@/store';
import { useTheme } from '@/theme';
import { safeGoBack } from '@/utils';

export function SecuritySettingsPanel() {
  const { theme } = useTheme();
  const settings = useSettings();
  const updateSetting = useAppStore((state) => state.updateSetting);
  const setLocked = useAppStore((state) => state.setLocked);
  const lastError = useAppStore((state) => state.lastError);

  const handleToggleLock = () => {
    void updateSetting('lockEnabled', !settings.lockEnabled);
  };

  const handlePreviewLock = () => {
    setLocked(true);
    router.replace(ROUTES.lock);
  };

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      {lastError ? (
        <StatusBanner tone="danger" title="Update failed" message={lastError.message} />
      ) : null}

      <Card elevated style={{ gap: theme.spacing.lg }}>
        <View style={styles.headerRow}>
          <SectionHeader
            title="Launch Lock"
            subtitle="Protect your workspace with a lock gate on startup."
          />
          <Badge
            label={settings.lockEnabled ? 'ENABLED' : 'DISABLED'}
            tone={settings.lockEnabled ? 'warning' : 'neutral'}
          />
        </View>
        <Divider />
        <StatusBanner
          tone="info"
          title="Stage 9 integration point"
          message="Salted PIN storage (SecureStore) and biometric authentication connect directly here."
        />
        <Button
          label={settings.lockEnabled ? 'Disable Launch Lock' : 'Enable Launch Lock'}
          variant={settings.lockEnabled ? 'danger' : 'primary'}
          leftIcon={settings.lockEnabled ? 'lock-open-outline' : 'lock-closed'}
          onPress={handleToggleLock}
        />
        <Button
          label="Preview Lock Screen"
          variant="ghost"
          rightIcon="arrow-forward-outline"
          onPress={handlePreviewLock}
        />
        <Button
          label="Back to Settings"
          variant="secondary"
          leftIcon="arrow-back-outline"
          onPress={() => safeGoBack(ROUTES.settingsTab)}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
});
