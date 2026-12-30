import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Card, ScreenContainer } from '@/components';
import { useAppStore } from '@/store';
import { useTheme } from '@/theme';

export default function ToolsScreen() {
  const { theme } = useTheme();
  const categories = useAppStore((state) => state.categories);

  return (
    <ScreenContainer>
      <AppText variant="heading">Seeded Categories</AppText>
      <AppText variant="bodySmall" tone="secondary">
        Category presets loaded directly from local SQLite migrations.
      </AppText>
      <View style={styles.list}>
        {categories.map((category) => (
          <Card key={category.id} elevated style={styles.row}>
            <View style={[styles.badge, { backgroundColor: theme.colors.surfaceMuted }]}>
              <Ionicons
                name={category.icon as keyof typeof Ionicons.glyphMap}
                size={20}
                color={category.color}
              />
            </View>
            <View style={styles.rowText}>
              <AppText variant="subtitle">{category.name}</AppText>
              <AppText variant="caption" tone="muted">
                {category.isDefault ? 'Default category' : 'Custom category'}
              </AppText>
            </View>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
});
