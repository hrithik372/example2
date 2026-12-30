import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  MetricCard,
  ScreenContainer,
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
      <View style={[styles.header, { gap: theme.spacing.xs }]}>
        <AppText variant="display">{APP_CONSTANTS.name}</AppText>
        <AppText variant="body" tone="secondary">
          Modular offline-first workspace — foundation ready.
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

      <Card style={{ gap: theme.spacing.md }}>
        <AppText variant="heading">Workspace Status</AppText>
        <AppText variant="bodySmall" tone="secondary">
          Launch lock: {settings.lockEnabled ? 'Enabled' : 'Disabled'} · Theme: {theme.scheme}
        </AppText>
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
  header: {},
  metricsRow: {
    flexDirection: 'row',
  },
});
