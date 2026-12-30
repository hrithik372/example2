import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  EmptyState,
  IconBadge,
  ScreenContainer,
  SectionHeader,
  StatusBanner,
} from '@/components';
import { ROUTES } from '@/constants';
import { useCategories } from '@/store';
import { useTheme } from '@/theme';
import { resolveCategoryIcon, safeGoBack } from '@/utils';

export interface CategoryDetailPanelProps {
  categoryId: string;
}

export function CategoryDetailPanel({ categoryId }: CategoryDetailPanelProps) {
  const { theme } = useTheme();
  const categories = useCategories();
  const category = categories.find((item) => item.id === categoryId);

  if (!category) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']} centered>
        <Card elevated>
          <EmptyState
            icon={
              <IconBadge
                name="folder-outline"
                size="xl"
                containerSize={60}
                circular
                color={theme.colors.warning}
                backgroundColor={theme.colors.warningSoft}
              />
            }
            title="Category not found"
            description="This category may have been removed or the link is invalid."
            actionLabel="Back to Categories"
            onAction={() => safeGoBack(ROUTES.toolsTab)}
          />
        </Card>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <Card elevated style={{ gap: theme.spacing.lg }}>
        <View style={styles.headerRow}>
          <IconBadge
            name={resolveCategoryIcon(category.icon)}
            color={category.color}
            size="lg"
            containerSize={56}
          />
          <View style={styles.headerMeta}>
            <Badge
              label={category.isDefault ? 'BUILT-IN' : 'CUSTOM'}
              tone={category.isDefault ? 'accent' : 'neutral'}
            />
          </View>
        </View>
        <SectionHeader
          title={category.name}
          subtitle={category.isDefault ? 'Default seeded category' : 'User-created category'}
        />
        <Divider />
        <View style={styles.metaRow}>
          <AppText variant="label" tone="muted">
            IDENTIFIER
          </AppText>
          <AppText variant="mono" tone="secondary">
            {category.id}
          </AppText>
        </View>
        <StatusBanner
          tone="info"
          title="Filtered records coming in Stage 12"
          message="Category-scoped history and custom presets will attach directly to this screen."
        />
        <Button
          label="Open Calculator"
          leftIcon="calculator"
          onPress={() => router.push(ROUTES.calculator)}
        />
        <Button
          label="Back to Categories"
          variant="secondary"
          leftIcon="arrow-back-outline"
          onPress={() => safeGoBack(ROUTES.toolsTab)}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerMeta: {
    alignItems: 'flex-end',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
});
