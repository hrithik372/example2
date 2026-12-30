import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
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

  const swatches = [
    { label: 'Canvas', color: theme.colors.background },
    { label: 'Surface', color: theme.colors.surfaceElevated },
    { label: 'Accent', color: theme.colors.accent },
    { label: 'Success', color: theme.colors.success },
  ];

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      {lastError ? (
        <StatusBanner tone="danger" title="Update failed" message={lastError.message} />
      ) : null}

      <Card elevated style={{ gap: theme.spacing.lg }}>
        <View style={styles.headerRow}>
          <SectionHeader
            title="Theme Mode"
            subtitle="Saved locally in SQLite and applied immediately."
          />
          <Badge label={theme.scheme.toUpperCase()} tone="accent" />
        </View>
        <SegmentedControl
          options={THEME_OPTIONS}
          value={settings.themeMode}
          onChange={(mode) => void updateSetting('themeMode', mode)}
        />
        <Divider />
        <View style={{ gap: theme.spacing.sm }}>
          <AppText variant="label" tone="muted">
            ACTIVE PALETTE PREVIEW
          </AppText>
          <View style={styles.swatchRow}>
            {swatches.map((swatch) => (
              <View key={swatch.label} style={styles.swatchItem}>
                <View
                  style={[
                    styles.swatchBox,
                    {
                      backgroundColor: swatch.color,
                      borderColor: theme.colors.borderStrong,
                      borderRadius: theme.radii.sm,
                    },
                  ]}
                />
                <AppText variant="caption" tone="muted">
                  {swatch.label}
                </AppText>
              </View>
            ))}
          </View>
        </View>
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
  swatchRow: {
    flexDirection: 'row',
    gap: 12,
  },
  swatchItem: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  swatchBox: {
    width: '100%',
    height: 36,
    borderWidth: 1,
  },
});
