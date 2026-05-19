import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

type EmptyStateProps = {
  title: string;
  description?: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      {description ? (
        <Text style={[styles.description, { color: colors.muted }]}>{description}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.sm,
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
});
