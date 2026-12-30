import { Redirect } from 'expo-router';
import React from 'react';

import { ROUTES } from '@/constants';
import { useIsLocked } from '@/store';

export default function IndexGate() {
  const isLocked = useIsLocked();
  return <Redirect href={isLocked ? ROUTES.lock : ROUTES.tabs} />;
}
