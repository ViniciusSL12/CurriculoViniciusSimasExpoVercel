import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Radii } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

type TagProps = {
  label: string;
};

export function Tag({ label }: TagProps) {
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <View style={[styles.tag, { borderColor: colors.border, backgroundColor: colors.background }]}> 
      <Text style={[styles.text, { color: colors.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    borderWidth: 1,
    borderRadius: Radii.sm,
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_500Medium',
    letterSpacing: 0.3,
  },
});
