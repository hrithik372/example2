import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Button, Card, ScreenContainer, StatusBanner } from '@/components';
import { useAppStore } from '@/store';
import { useTheme } from '@/theme';

export default function HomeScreen() {
  const { theme } = useTheme();
  const categories = useAppStore((state) => state.categories);
  const recordCount = useAppStore((state) => state.recordCount);
  const lockEnabled = useAppStore((state) => state.settings.lockEnabled);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <AppText variant="display">SafeCal</AppText>
        <AppText variant="body" tone="secondary">
          Foundation shell ready — Phase A (Stages 1–6) complete.
        </AppText>
      </View>

      <StatusBanner
        tone="success"
        title="Local database connected"
        message={`SQLite migrations applied with ${categories.length} default categories seeded.`}
      />

      <View style={styles.metricsRow}>
        <Card elevated style={styles.metricCard}>
          <AppText variant="label" tone="muted">
            SAVED RECORDS
          </AppText>
          <AppText variant="display">{recordCount}</AppText>
        </Card>
        <Card elevated style={styles.metricCard}>
          <AppText variant="label" tone="muted">
            CATEGORIES
          </AppText>
          <AppText variant="display">{categories.length}</AppText>
        </Card>
      </View>

      <Card style={styles.sectionCard}>
        <AppText variant="heading">Foundation Status</AppText>
        <AppText variant="bodySmall" tone="secondary">
          Lock gate: {lockEnabled ? 'Enabled' : 'Disabled'} · Theme: {theme.scheme}
        </AppText>
        <Button
          label="Open Workspace Details"
          variant="secondary"
          onPress={() => router.push('/modal/info')}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metricCard: {
    flex: 1,
    gap: 6,
  },
  sectionCard: {
    gap: 12,
  },
});
