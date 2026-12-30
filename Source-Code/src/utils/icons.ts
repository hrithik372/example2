import { Ionicons } from '@expo/vector-icons';

export type SafeIconName = keyof typeof Ionicons.glyphMap;

const ALLOWED_CATEGORY_ICONS = new Set<SafeIconName>([
  'calculator',
  'wallet',
  'swap-horizontal',
  'lock-closed',
  'shield-checkmark-outline',
  'folder-outline',
  'star-outline',
  'pricetag-outline',
  'analytics-outline',
]);

/**
 * Validates icon names loaded from SQLite before passing them to Ionicons.
 */
export function resolveCategoryIcon(icon: string): SafeIconName {
  if (ALLOWED_CATEGORY_ICONS.has(icon as SafeIconName)) {
    return icon as SafeIconName;
  }
  return 'folder-outline';
}

export function resolveColorValue(color: unknown, fallback: string): string {
  return typeof color === 'string' && color.length > 0 ? color : fallback;
}
