import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Badge,
  Button,
  Card,
  Divider,
  IconBadge,
  ScreenContainer,
  SectionHeader,
  StatusBanner,
} from '@/components';
import { ROUTES } from '@/constants';
import { useTheme } from '@/theme';
import { safeGoBack } from '@/utils';

export function CalculatorPanel() {
  const { theme } = useTheme();

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']} avoidKeyboard>
      <Card elevated style={{ gap: theme.spacing.lg }}>
        <View style={styles.topRow}>
          <IconBadge
            name="calculator"
            color={theme.colors.accent}
            backgroundColor={theme.colors.accentSoft}
            size="lg"
            containerSize={56}
          />
          <Badge label="WORKSPACE READY" tone="accent" />
        </View>
        <SectionHeader
          title="Calculator Workspace"
          subtitle="Dedicated stack route wired with responsive spacing, keyboard avoidance, and safe back navigation."
        />
        <Divider />
        <StatusBanner
          tone="info"
          title="Calculation engine scheduled for Stages 7 & 11"
          message="Expression parsing, precision formatting, and SQLite save actions plug straight into this screen."
        />
        <Button
          label="Go to History"
          leftIcon="time-outline"
          onPress={() => router.navigate(ROUTES.historyTab)}
        />
        <Button
          label="Back"
          variant="secondary"
          leftIcon="arrow-back-outline"
          onPress={() => safeGoBack(ROUTES.homeTab)}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
