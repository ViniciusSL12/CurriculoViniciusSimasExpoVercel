import React from 'react';
import { StyleSheet, View } from 'react-native';

import { EducationCard } from '@/components/EducationCard';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { SectionCard } from '@/components/SectionCard';
import { Tag } from '@/components/Tag';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';
import { useResumeData } from '@/hooks/useResumeData';

export default function AcademicaScreen() {
  const { data, loading } = useResumeData();
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <Screen title="Experiencia Academica" subtitle="Formacao e certificacoes" actions={<ThemeToggle />}>
      {loading ? <EmptyState title="Carregando dados..." /> : null}
      {!loading && !data ? <EmptyState title="Sem dados" description="Configure o Back4App." /> : null}
      {!loading && data ? (
        <>
          {data.academic.map((item) => (
            <EducationCard key={item.id} item={item} />
          ))}
          <SectionCard title="Formacao complementar">
            {data.certifications.length === 0 ? (
              <Text style={[styles.muted, { color: colors.muted }]}>Sem itens cadastrados.</Text>
            ) : (
              <View style={styles.certList}>
                {data.certifications.map((item) => (
                  <View key={item.id} style={styles.certItem}>
                    <Text style={[styles.certTitle, { color: colors.text }]}>{item.course}</Text>
                    <Text style={[styles.certMeta, { color: colors.muted }]}> 
                      {item.institution} • {item.period}
                    </Text>
                    {item.details && item.details.length > 0 ? (
                      <View style={styles.certTags}>
                        {item.details.map((detail) => (
                          <Tag key={`${item.id}-${detail}`} label={detail} />
                        ))}
                      </View>
                    ) : null}
                  </View>
                ))}
              </View>
            )}
          </SectionCard>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: {
    fontSize: 13,
    marginBottom: Spacing.sm,
  },
  certList: {
    gap: Spacing.md,
  },
  certItem: {
    gap: 6,
  },
  certTitle: {
    fontSize: 15,
    fontFamily: 'SpaceGrotesk_500Medium',
  },
  certMeta: {
    fontSize: 12,
  },
  certTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
