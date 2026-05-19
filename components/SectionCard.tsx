import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Radii, Spacing } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

type SectionCardProps = {
  title: string;
  children: React.ReactNode;
  right?: React.ReactNode;
};

export function SectionCard({ title, children, right }: SectionCardProps) {
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        {right ? <View style={styles.right}>{right}</View> : null}
      </View>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  title: {
    fontSize: 18,
    fontFamily: 'SpaceGrotesk_700Bold',
    flex: 1,
    flexShrink: 1,
  },
  right: {
    alignItems: 'flex-end',
    maxWidth: '45%',
  },
  body: {
    gap: Spacing.sm,
  },
});
