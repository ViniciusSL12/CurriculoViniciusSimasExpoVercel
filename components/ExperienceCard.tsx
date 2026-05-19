import React from 'react';
import { StyleSheet, View } from 'react-native';

import { SectionCard } from '@/components/SectionCard';
import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';
import { Experience } from '@/types/resume';

type ExperienceCardProps = {
  item: Experience;
};

export function ExperienceCard({ item }: ExperienceCardProps) {
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <SectionCard
      title={item.role}
      right={<Text style={[styles.period, { color: colors.accent }]}>{item.period}</Text>}>
      <View style={styles.meta}>
        <Text style={[styles.company, { color: colors.text }]}>{item.company}</Text>
        <Text style={[styles.location, { color: colors.muted }]}>{item.location}</Text>
      </View>
      <View style={styles.highlights}>
        {item.highlights.map((highlight, index) => (
          <Text key={`${item.id}-highlight-${index}`} style={[styles.highlight, { color: colors.text }]}> 
            {`• ${highlight}`}
          </Text>
        ))}
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  meta: {
    gap: 4,
  },
  company: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
  location: {
    fontSize: 13,
  },
  period: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_500Medium',
    textAlign: 'right',
    flexShrink: 1,
  },
  highlights: {
    marginTop: Spacing.sm,
    gap: 6,
  },
  highlight: {
    fontSize: 13,
    lineHeight: 18,
  },
});
