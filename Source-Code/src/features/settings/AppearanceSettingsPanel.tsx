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
import { safeGoBack } from '@/utils';

const THEME_OPTIONS: readonly SegmentedOption<ThemeMode>[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function AppearanceSettingsPanel() {
  const { theme } = useTheme();
  const settings = useSettings();
  const updateSetting = useAppStore((state) => state.updateSetting);
  const lastError = useAppStore((state) => state.lastError);

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      {lastError ? (
        <StatusBanner tone="danger" title="Update failed" message={lastError.message} />
      ) : null}

      <Card elevated style={{ gap: theme.spacing.md }}>
        <SectionHeader
          title="Theme Mode"
          subtitle="Saved locally in SQLite and applied immediately."
        />
        <SegmentedControl
          options={THEME_OPTIONS}
          value={settings.themeMode}
          onChange={(mode) => void updateSetting('themeMode', mode)}
        />
        <Button
          label="Back to Settings"
          variant="secondary"
          onPress={() => safeGoBack(ROUTES.settingsTab)}
        />
      </Card>
    </ScreenContainer>
  );
}
