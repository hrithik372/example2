import { useLocalSearchParams } from 'expo-router';
import React from 'react';

import { CategoryDetailPanel } from '@/features/tools';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const normalizedId = Array.isArray(id) ? (id[0] ?? '') : (id ?? '');

  return <CategoryDetailPanel categoryId={normalizedId} />;
}
