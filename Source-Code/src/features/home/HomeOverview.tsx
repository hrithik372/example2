import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  ListRow,
  MetricCard,
  ScreenContainer,
  SectionHeader,
  StatusBanner,
} from '@/components';
import { APP_CONSTANTS, ROUTES } from '@/constants';
import { useCategories, useRecordCount, useSettings } from '@/store';
import { useTheme } from '@/theme';

export function HomeOverview() {
  const { theme } = useTheme();
  const categories = useCategories();
  const recordCount = useRecordCount();
  const settings = useSettings();

  return (
    <ScreenContainer>
      <View style={{ gap: theme.spacing.xs }}>
        <AppText variant="display">{APP_CONSTANTS.name}</AppText>
        <AppText variant="body" tone="secondary">
          Modular offline-first workspace — navigation ready.
        </AppText>
      </View>

      <StatusBanner
        tone="success"
        title="Local database connected"
        message={`SQLite migrations applied with ${categories.length} default categories seeded.`}
      />

      <View style={[styles.metricsRow, { gap: theme.spacing.md }]}>
        <MetricCard label="Saved Records" value={recordCount} />
        <MetricCard label="Categories" value={categories.length} />
      </View>

      <View style={{ gap: theme.spacing.md }}>
        <SectionHeader title="Quick Navigation" />
        <ListRow
          title="Calculator"
          subtitle="Open the calculation workspace"
          iconName="calculator"
          iconColor={theme.colors.accent}
          showChevron
          onPress={() => router.push(ROUTES.calculator)}
        />
        <ListRow
          title="History"
          subtitle="Browse saved records"
          iconName="time-outline"
          iconColor={theme.colors.success}
          showChevron
          onPress={() => router.navigate(ROUTES.historyTab)}
        />
        <ListRow
          title="Categories & Tools"
          subtitle="Explore seeded categories"
          iconName="grid-outline"
          iconColor={theme.colors.warning}
          showChevron
          onPress={() => router.navigate(ROUTES.toolsTab)}
        />
        <ListRow
          title="Settings"
          subtitle={`Theme: ${theme.scheme} · Launch lock: ${settings.lockEnabled ? 'On' : 'Off'}`}
          iconName="settings-outline"
          iconColor={theme.colors.textSecondary}
          showChevron
          onPress={() => router.navigate(ROUTES.settingsTab)}
        />
      </View>

      <Card style={{ gap: theme.spacing.md }}>
        <SectionHeader title="Workspace" subtitle="Inspect app architecture and storage status." />
        <Button
          label="Open Workspace Details"
          variant="secondary"
          onPress={() => router.push(ROUTES.infoModal)}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
  },
});
