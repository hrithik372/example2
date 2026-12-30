import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { ListRow, ScreenContainer, SectionHeader, StatusBanner } from '@/components';
import { ROUTES } from '@/constants';
import { useAppStore, useSettings } from '@/store';
import { useTheme } from '@/theme';

export function SettingsPanel() {
  const { theme } = useTheme();
  const settings = useSettings();
  const lastError = useAppStore((state) => state.lastError);

  return (
    <ScreenContainer>
      {lastError ? (
        <StatusBanner tone="danger" title="Settings error" message={lastError.message} />
      ) : null}

      <View style={{ gap: theme.spacing.md }}>
        <SectionHeader title="Preferences" subtitle="Manage appearance and security options." />
        <ListRow
          title="Appearance"
          subtitle={`Current theme: ${settings.themeMode}`}
          iconName="pricetag-outline"
          iconColor={theme.colors.accent}
          showChevron
          onPress={() => router.push(ROUTES.appearanceSettings)}
        />
        <ListRow
          title="Security & Lock"
          subtitle={`Launch lock: ${settings.lockEnabled ? 'Enabled' : 'Disabled'}`}
          iconName="lock-closed"
          iconColor={theme.colors.warning}
          showChevron
          onPress={() => router.push(ROUTES.securitySettings)}
        />
      </View>

      <View style={{ gap: theme.spacing.md }}>
        <SectionHeader title="About" />
        <ListRow
          title="Workspace Details"
          subtitle="Architecture, storage, and SDK information"
          iconName="shield-checkmark-outline"
          iconColor={theme.colors.success}
          showChevron
          onPress={() => router.push(ROUTES.infoModal)}
        />
      </View>
    </ScreenContainer>
  );
}
