import React from 'react';
import { StyleSheet, View } from 'react-native';

import { SectionCard } from '@/components/SectionCard';
import { Tag } from '@/components/Tag';
import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';
import { Education } from '@/types/resume';

type EducationCardProps = {
  item: Education;
};

export function EducationCard({ item }: EducationCardProps) {
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <SectionCard
      title={item.course}
      right={<Text style={[styles.period, { color: colors.accent }]}>{item.period}</Text>}>
      <View style={styles.meta}>
        <Text style={[styles.institution, { color: colors.text }]}>{item.institution}</Text>
        {item.status ? <Text style={[styles.status, { color: colors.muted }]}>{item.status}</Text> : null}
      </View>
      {item.details && item.details.length > 0 ? (
        <View style={styles.details}>
          {item.details.map((detail) => (
            <Tag key={`${item.id}-${detail}`} label={detail} />
          ))}
        </View>
      ) : null}
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  meta: {
    gap: 4,
  },
  institution: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
  status: {
    fontSize: 13,
  },
  period: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_500Medium',
    textAlign: 'right',
    flexShrink: 1,
  },
  details: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: Spacing.sm,
  },
});
