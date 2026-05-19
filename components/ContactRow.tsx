import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

type ContactRowProps = {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  value: string;
  href?: string;
};

export function ContactRow({ icon, label, value, href }: ContactRowProps) {
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  const content = (
    <View style={styles.row}>
      <FontAwesome name={icon} size={16} color={colors.accent} />
      <View style={styles.texts}>
        <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
        <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
      </View>
    </View>
  );

  if (href) {
    return (
      <Pressable onPress={() => Linking.openURL(href)}>
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  texts: {
    gap: 2,
  },
  label: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  value: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
});
