import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ListRow, ScreenContainer, SectionHeader } from '@/components';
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
        subtitle="Category presets loaded via the records service from local SQLite."
      />
      <View style={[styles.list, { gap: theme.spacing.md }]}>
        {categories.map((category) => (
          <ListRow
            key={category.id}
            title={category.name}
            subtitle={category.isDefault ? 'Default category' : 'Custom category'}
            iconName={resolveCategoryIcon(category.icon)}
            iconColor={category.color}
          />
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {},
});
