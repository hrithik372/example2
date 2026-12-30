import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { ListRow, ScreenContainer, SectionHeader } from '@/components';
import { ROUTES } from '@/constants';
import { useCategories } from '@/store';
import { useTheme } from '@/theme';
import { resolveCategoryIcon } from '@/utils';

export function CategoryList() {
  const { theme } = useTheme();
  const categories = useCategories();

  return (
    <ScreenContainer>
      <SectionHeader
        title="Seeded Categories"
        subtitle="Tap any category to inspect details and related actions."
      />
      <View style={{ gap: theme.spacing.md }}>
        {categories.map((category) => (
          <ListRow
            key={category.id}
            title={category.name}
            subtitle={category.isDefault ? 'Default category' : 'Custom category'}
            iconName={resolveCategoryIcon(category.icon)}
            iconColor={category.color}
            showChevron
            accessibilityHint={`Opens details for ${category.name}`}
            onPress={() => router.push(ROUTES.categoryDetail(category.id))}
          />
        ))}
      </View>
    </ScreenContainer>
  );
}
