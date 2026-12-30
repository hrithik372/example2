import { router } from 'expo-router';
import React from 'react';

import {
  Button,
  Card,
  ScreenContainer,
  SectionHeader,
  SegmentedControl,
  StatusBanner,
  type SegmentedOption,
} from '@/components';
import { ROUTES } from '@/constants';
import { useAppStore, useSettings } from '@/store';
import { useTheme } from '@/theme';
import type { ThemeMode } from '@/types';

const THEME_OPTIONS: readonly SegmentedOption<ThemeMode>[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function SettingsPanel() {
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
    <ScreenContainer>
      {lastError ? (
        <StatusBanner tone="danger" title="Settings update failed" message={lastError.message} />
      ) : null}

      <Card elevated style={{ gap: theme.spacing.md }}>
        <SectionHeader
          title="Appearance"
          subtitle="Persisted in local SQLite via settingsService."
        />
        <SegmentedControl
          options={THEME_OPTIONS}
          value={settings.themeMode}
          onChange={(mode) => void updateSetting('themeMode', mode)}
        />
      </Card>

      <Card elevated style={{ gap: theme.spacing.md }}>
        <SectionHeader
          title="Security Preview"
          subtitle={`Route guard: ${settings.lockEnabled ? 'Enabled on launch' : 'Disabled'}. Full PIN and biometric verification ship in Stage 9.`}
        />
        <Button
          label={settings.lockEnabled ? 'Disable Launch Lock' : 'Enable Launch Lock'}
          variant="secondary"
          onPress={handleToggleLock}
        />
        <Button label="Preview Lock Screen" variant="ghost" onPress={handlePreviewLock} />
      </Card>
    </ScreenContainer>
  );
}
