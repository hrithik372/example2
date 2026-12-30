import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { Badge, ListRow, ResponsiveGrid, ScreenContainer, SectionHeader } from '@/components';
import { ROUTES } from '@/constants';
import { useResponsive } from '@/hooks';
import { useCategories } from '@/store';
import { useTheme } from '@/theme';
import { resolveCategoryIcon } from '@/utils';

export function CategoryList() {
  const { theme } = useTheme();
  const responsive = useResponsive();
  const categories = useCategories();

  return (
    <ScreenContainer>
      <View style={{ gap: theme.spacing.md }}>
        <SectionHeader
          title="Seeded Categories"
          subtitle="Tap any category to inspect details and related actions."
          action={<Badge label={`${categories.length} TOTAL`} tone="accent" />}
        />
        <ResponsiveGrid columns={responsive.gridColumns} gap={theme.spacing.md}>
          {categories.map((category) => (
            <ListRow
              key={category.id}
              title={category.name}
              subtitle={category.isDefault ? 'Default category' : 'Custom category'}
              iconName={resolveCategoryIcon(category.icon)}
              iconColor={category.color}
              trailing={
                category.isDefault ? <Badge label="DEFAULT" tone="neutral" /> : undefined
              }
              showChevron
              accessibilityHint={`Opens details for ${category.name}`}
              onPress={() => router.push(ROUTES.categoryDetail(category.id))}
            />
          ))}
        </ResponsiveGrid>
      </View>
    </ScreenContainer>
  );
}
