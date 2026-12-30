import { router } from 'expo-router';
import React from 'react';

import {
  AppText,
  Button,
  Card,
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
      <ScreenContainer edges={['bottom', 'left', 'right']} contentStyle={{ justifyContent: 'center' }}>
        <Card>
          <EmptyState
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
      <Card elevated style={{ gap: theme.spacing.md }}>
        <IconBadge
          name={resolveCategoryIcon(category.icon)}
          color={category.color}
          size={24}
          containerSize={52}
        />
        <SectionHeader
          title={category.name}
          subtitle={category.isDefault ? 'Built-in default category' : 'Custom category'}
        />
        <AppText variant="bodySmall" tone="secondary">
          Category ID: {category.id}
        </AppText>
        <StatusBanner
          tone="info"
          title="Filtered records coming in Stage 12"
          message="Category-scoped history and custom presets will attach directly to this screen."
        />
        <Button label="Open Calculator" onPress={() => router.push(ROUTES.calculator)} />
        <Button
          label="Back to Categories"
          variant="secondary"
          onPress={() => safeGoBack(ROUTES.toolsTab)}
        />
      </Card>
    </ScreenContainer>
  );
}
