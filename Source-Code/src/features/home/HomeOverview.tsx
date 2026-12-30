import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  ListRow,
  MetricCard,
  ResponsiveGrid,
  ScreenContainer,
  SectionHeader,
  StatusBanner,
} from '@/components';
import { APP_CONSTANTS, ROUTES } from '@/constants';
import { useResponsive } from '@/hooks';
import { useCategories, useRecordCount, useSettings } from '@/store';
import { useTheme } from '@/theme';

export function HomeOverview() {
  const { theme } = useTheme();
  const responsive = useResponsive();
  const categories = useCategories();
  const recordCount = useRecordCount();
  const settings = useSettings();

  return (
    <ScreenContainer>
      <View style={[styles.hero, { gap: theme.spacing.sm }]}>
        <View style={styles.heroTitleRow}>
          <AppText variant="display">{APP_CONSTANTS.name}</AppText>
          <Badge label="OFFLINE-FIRST" tone="accent" icon="shield-checkmark-outline" />
        </View>
        <AppText variant="body" tone="secondary">
          Private, modular calculation workspace built for speed and clarity.
        </AppText>
      </View>

      <StatusBanner
        tone="success"
        title="Local database connected"
        message={`SQLite migrations applied with ${categories.length} default categories ready.`}
      />

      <ResponsiveGrid columns={responsive.metricColumns} gap={theme.spacing.md}>
        <MetricCard
          label="Saved Records"
          value={recordCount}
          caption="Stored locally on device"
          icon="document-text-outline"
          iconColor={theme.colors.accent}
        />
        <MetricCard
          label="Categories"
          value={categories.length}
          caption="Default & custom groups"
          icon="folder-outline"
          iconColor={theme.colors.success}
        />
      </ResponsiveGrid>

      <View style={{ gap: theme.spacing.md }}>
        <SectionHeader
          title="Quick Navigation"
          subtitle="Jump directly to any workspace screen."
        />
        <ResponsiveGrid columns={responsive.gridColumns} gap={theme.spacing.md}>
          <ListRow
            title="Calculator"
            subtitle="Open the calculation workspace"
            iconName="calculator"
            iconColor={theme.colors.accent}
            iconBackgroundColor={theme.colors.accentSoft}
            showChevron
            onPress={() => router.push(ROUTES.calculator)}
          />
          <ListRow
            title="History"
            subtitle="Browse saved records"
            iconName="time-outline"
            iconColor={theme.colors.success}
            iconBackgroundColor={theme.colors.successSoft}
            showChevron
            onPress={() => router.navigate(ROUTES.historyTab)}
          />
          <ListRow
            title="Categories & Tools"
            subtitle="Explore seeded categories"
            iconName="grid-outline"
            iconColor={theme.colors.warning}
            iconBackgroundColor={theme.colors.warningSoft}
            showChevron
            onPress={() => router.navigate(ROUTES.toolsTab)}
          />
          <ListRow
            title="Settings"
            subtitle={`Theme: ${theme.scheme} · Lock: ${settings.lockEnabled ? 'On' : 'Off'}`}
            iconName="settings-outline"
            iconColor={theme.colors.textSecondary}
            showChevron
            onPress={() => router.navigate(ROUTES.settingsTab)}
          />
        </ResponsiveGrid>
      </View>

      <Card variant="tinted" style={{ gap: theme.spacing.md }}>
        <SectionHeader
          title="Workspace Summary"
          subtitle="Inspect app architecture, theme mode, and storage status."
        />
        <Divider />
        <View style={styles.badgeRow}>
          <Badge
            label={settings.lockEnabled ? 'Lock On' : 'Lock Off'}
            tone={settings.lockEnabled ? 'warning' : 'neutral'}
            icon={settings.lockEnabled ? 'lock-closed' : 'lock-open-outline'}
          />
          <Badge label={`Theme: ${theme.scheme}`} tone="neutral" icon="color-palette-outline" />
          <Badge label={responsive.sizeClass.toUpperCase()} tone="accent" />
        </View>
        <Button
          label="Open Workspace Details"
          variant="secondary"
          rightIcon="arrow-forward-outline"
          onPress={() => router.push(ROUTES.infoModal)}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {},
  heroTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
