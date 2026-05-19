import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ContactRow } from '@/components/ContactRow';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { SectionCard } from '@/components/SectionCard';
import { StatusBadge } from '@/components/StatusBadge';
import { Tag } from '@/components/Tag';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';
import { useResumeData } from '@/hooks/useResumeData';

export default function HomeScreen() {
  const { data, loading, error, source } = useResumeData();
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <Screen
      title={data?.profile.name ?? 'Curriculo'}
      subtitle={data?.profile.title ?? 'Carregando dados'}
      actions={<ThemeToggle />}
    >
      {loading ? (
        <EmptyState title="Carregando curriculo..." description="Conectando ao Neon." />
      ) : null}
      {!loading && !data ? (
        <EmptyState title="Sem dados" description="Configure o Neon para carregar o curriculo." />
      ) : null}
      {!loading && data ? (
        <>
          <View style={styles.badges}>
            <StatusBadge label={source === 'backend' ? 'Dados: Neon' : 'Dados: Erro de conexao'} />
          </View>
          <SectionCard title="Resumo">
            <Text style={[styles.summary, { color: colors.text }]}>{data.profile.summary}</Text>
            <View style={styles.contacts}>
              <ContactRow icon="map-marker" label="Local" value={data.profile.location} />
              <ContactRow
                icon="envelope"
                label="Email"
                value={data.profile.email}
                href={`mailto:${data.profile.email}`}
              />
              {data.profile.linkedinUrl ? (
                <ContactRow
                  icon="linkedin"
                  label="LinkedIn"
                  value={data.profile.linkedinUrl}
                  href={data.profile.linkedinUrl}
                />
              ) : null}
            </View>
          </SectionCard>

          <SectionCard title="Competencias">
            <View style={styles.skillGroups}>
              {data.skills.map((group) => (
                <View key={group.id} style={styles.skillGroup}>
                  <Text style={[styles.skillTitle, { color: colors.text }]}>{group.title}</Text>
                  <View style={styles.skillTags}>
                    {group.items.map((item) => (
                      <Tag key={`${group.id}-${item}`} label={item} />
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </SectionCard>

          {error ? <Text style={[styles.error, { color: colors.accent }]}>{error}</Text> : null}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    fontSize: 14,
    lineHeight: 20,
  },
  contacts: {
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  skillGroups: {
    gap: Spacing.md,
  },
  skillGroup: {
    gap: Spacing.sm,
  },
  skillTitle: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
  skillTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badges: {
    marginBottom: Spacing.md,
  },
  error: {
    marginTop: Spacing.sm,
    fontSize: 12,
  },
});
