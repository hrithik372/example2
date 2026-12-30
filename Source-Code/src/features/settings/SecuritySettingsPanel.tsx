import { router } from 'expo-router';
import React from 'react';

import { Button, Card, ScreenContainer, SectionHeader, StatusBanner } from '@/components';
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

      <Card elevated style={{ gap: theme.spacing.md }}>
        <SectionHeader
          title="Launch Lock"
          subtitle={`Currently ${settings.lockEnabled ? 'enabled' : 'disabled'}. Full PIN & biometric auth ship in Stage 9.`}
        />
        <Button
          label={settings.lockEnabled ? 'Disable Launch Lock' : 'Enable Launch Lock'}
          variant="secondary"
          onPress={handleToggleLock}
        />
        <Button label="Preview Lock Screen" variant="ghost" onPress={handlePreviewLock} />
        <Button
          label="Back to Settings"
          variant="secondary"
          onPress={() => safeGoBack(ROUTES.settingsTab)}
        />
      </Card>
    </ScreenContainer>
  );
}
