import React from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { SectionCard } from '@/components/SectionCard';
import { Tag } from '@/components/Tag';
import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';
import { Project } from '@/types/resume';

type ProjectCardProps = {
  item: Project;
};

export function ProjectCard({ item }: ProjectCardProps) {
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <SectionCard
      title={item.title}
      right={item.year ? <Text style={[styles.year, { color: colors.accent }]}>{item.year}</Text> : null}>
      <Text style={[styles.context, { color: colors.muted }]}>{item.context}</Text>
      <Text style={[styles.description, { color: colors.text }]}>{item.description}</Text>
      <View style={styles.tags}>
        {item.tech.map((tech) => (
          <Tag key={`${item.id}-${tech}`} label={tech} />
        ))}
      </View>
      {item.links && item.links.length > 0 ? (
        <View style={styles.links}>
          {item.links.map((link) => (
            <Pressable key={link.url} onPress={() => Linking.openURL(link.url)}>
              <Text style={[styles.linkText, { color: colors.tint }]}>{link.label}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  context: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
  description: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: Spacing.sm,
  },
  year: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_500Medium',
    textAlign: 'right',
    flexShrink: 1,
  },
  links: {
    flexDirection: 'row',
    gap: 16,
    marginTop: Spacing.sm,
  },
  linkText: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
});
