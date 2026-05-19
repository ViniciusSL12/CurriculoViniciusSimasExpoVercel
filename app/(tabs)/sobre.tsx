import React from 'react';
import { StyleSheet, View } from 'react-native';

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

const technologies = [
  'React Native',
  'Expo SDK',
  'Expo Router',
  'Parse SDK (Back4App)',
  'AsyncStorage',
  'Expo Linear Gradient',
  'Expo Google Fonts',
  'TypeScript',
];

export default function SobreScreen() {
  const { data, loading, source } = useResumeData();
  const { scheme } = useTheme();
  const colors = Colors[scheme];

  return (
    <Screen title="Sobre" subtitle="Tecnologias e extras" actions={<ThemeToggle />}>
      {loading ? <EmptyState title="Carregando dados..." /> : null}
      {!loading && !data ? <EmptyState title="Sem dados" description="Configure o Back4App." /> : null}
      {!loading && data ? (
        <>
          <View style={styles.badges}>
            <StatusBadge label={source === 'backend' ? 'Dados: Back4App' : 'Dados: Erro de conexao'} />
          </View>
          <SectionCard title="Sobre o app">
            <Text style={[styles.text, { color: colors.text }]}> 
              App de curriculo/portfolio com navegacao por abas, focado em visual moderno,
              organizacao e leitura rapida. Os dados sao carregados do Back4App.
            </Text>
          </SectionCard>

          <SectionCard title="Tecnologias usadas">
            <View style={styles.tags}>
              {technologies.map((tech) => (
                <Tag key={tech} label={tech} />
              ))}
            </View>
          </SectionCard>

          <SectionCard title="Funcionalidade extra">
            <Text style={[styles.text, { color: colors.text }]}> 
              Tema claro/escuro com toggle e persistencia local via AsyncStorage.
            </Text>
          </SectionCard>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  badges: {
    marginBottom: Spacing.md,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
