export const APP_CONSTANTS = {
  name: 'SafeCal',
  databaseName: 'safecal.db',
  defaultRecordListLimit: 50,
  minTouchTargetHeight: 48,
} as const;

export const ROUTES = {
  root: '/',
  lock: '/(auth)/lock',
  tabs: '/(tabs)',
  infoModal: '/modal/info',
} as const;

export interface DefaultCategorySeed {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export const DEFAULT_CATEGORY_SEEDS: readonly DefaultCategorySeed[] = [
  { id: 'cat-general', name: 'General', color: '#0284C7', icon: 'calculator' },
  { id: 'cat-finance', name: 'Finance', color: '#059669', icon: 'wallet' },
  { id: 'cat-unit', name: 'Unit & Metric', color: '#7C3AED', icon: 'swap-horizontal' },
  { id: 'cat-private', name: 'Private Vault', color: '#D97706', icon: 'lock-closed' },
];
