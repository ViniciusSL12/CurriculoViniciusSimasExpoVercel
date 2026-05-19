import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Radii } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

type StatusBadgeProps = {
  label: string;
};

export function StatusBadge({ label }: StatusBadgeProps) {
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <View style={[styles.badge, { borderColor: colors.border, backgroundColor: colors.background }]}> 
      <Text style={[styles.text, { color: colors.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    borderRadius: Radii.sm,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontFamily: 'SpaceGrotesk_500Medium',
    letterSpacing: 0.3,
  },
});
