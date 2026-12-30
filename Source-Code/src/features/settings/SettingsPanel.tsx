import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import {
  Badge,
  ListRow,
  ResponsiveGrid,
  ScreenContainer,
  SectionHeader,
  StatusBanner,
} from '@/components';
import { ROUTES } from '@/constants';
import { useResponsive } from '@/hooks';
import { useAppStore, useSettings } from '@/store';
import { useTheme } from '@/theme';

export function SettingsPanel() {
  const { theme } = useTheme();
  const responsive = useResponsive();
  const settings = useSettings();
  const lastError = useAppStore((state) => state.lastError);

  return (
    <ScreenContainer>
      {lastError ? (
        <StatusBanner tone="danger" title="Settings error" message={lastError.message} />
      ) : null}

      <View style={{ gap: theme.spacing.md }}>
        <SectionHeader title="Preferences" subtitle="Manage appearance and security options." />
        <ResponsiveGrid columns={responsive.gridColumns} gap={theme.spacing.md}>
          <ListRow
            title="Appearance"
            subtitle="Theme mode and color tokens"
            iconName="color-palette-outline"
            iconColor={theme.colors.accent}
            iconBackgroundColor={theme.colors.accentSoft}
            trailing={<Badge label={settings.themeMode.toUpperCase()} tone="neutral" />}
            showChevron
            onPress={() => router.push(ROUTES.appearanceSettings)}
          />
          <ListRow
            title="Security & Lock"
            subtitle="Launch guard and lock screen preview"
            iconName="lock-closed"
            iconColor={theme.colors.warning}
            iconBackgroundColor={theme.colors.warningSoft}
            trailing={
              <Badge
                label={settings.lockEnabled ? 'ON' : 'OFF'}
                tone={settings.lockEnabled ? 'warning' : 'neutral'}
              />
            }
            showChevron
            onPress={() => router.push(ROUTES.securitySettings)}
          />
        </ResponsiveGrid>
      </View>

      <View style={{ gap: theme.spacing.md }}>
        <SectionHeader title="About" subtitle="Architecture, runtime, and storage info." />
        <ListRow
          title="Workspace Details"
          subtitle="Design system, layered services, and SDK details"
          iconName="layers-outline"
          iconColor={theme.colors.success}
          iconBackgroundColor={theme.colors.successSoft}
          showChevron
          onPress={() => router.push(ROUTES.infoModal)}
        />
      </View>
    </ScreenContainer>
  );
}
