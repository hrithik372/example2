import { useLocalSearchParams } from 'expo-router';
import React from 'react';

import { RecordDetailPanel } from '@/features/records';

export default function RecordDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const normalizedId = Array.isArray(id) ? (id[0] ?? '') : (id ?? '');

  return <RecordDetailPanel recordId={normalizedId} />;
}
