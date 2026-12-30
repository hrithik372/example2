import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

export interface ResponsiveGridProps {
  columns: number;
  gap?: number;
  children: React.ReactNode;
}

/**
 * Evenly distributes items into a responsive multi-column layout using pure Flexbox.
 */
export function ResponsiveGrid({ columns, gap, children }: ResponsiveGridProps) {
  const { theme } = useTheme();
  const items = React.Children.toArray(children);
  const safeColumns = Math.max(1, Math.floor(columns));
  const resolvedGap = gap ?? theme.spacing.md;

  if (safeColumns === 1) {
    return <View style={{ gap: resolvedGap }}>{items}</View>;
  }

  const rows: React.ReactNode[][] = [];
  for (let i = 0; i < items.length; i += safeColumns) {
    rows.push(items.slice(i, i + safeColumns));
  }

  return (
    <View style={{ gap: resolvedGap }}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={[styles.row, { gap: resolvedGap }]}>
          {row.map((item, colIndex) => (
            <View key={colIndex} style={styles.cell}>
              {item}
            </View>
          ))}
          {row.length < safeColumns
            ? Array.from({ length: safeColumns - row.length }).map((_, fillerIndex) => (
                <View key={`filler-${fillerIndex}`} style={styles.cell} />
              ))
            : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  cell: {
    flex: 1,
  },
});
