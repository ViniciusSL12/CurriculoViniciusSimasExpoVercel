import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Radii } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

export function ThemeToggle() {
  const { scheme, toggle } = useTheme();
  const colors = Colors[scheme];

  return (
    <Pressable onPress={toggle} style={[styles.button, { borderColor: colors.border }]}> 
      <View style={styles.content}>
        <FontAwesome
          name={scheme === 'dark' ? 'moon-o' : 'sun-o'}
          size={16}
          color={colors.accent}
        />
        <Text style={[styles.label, { color: colors.text }]}>Tema</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderRadius: Radii.md,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
});
