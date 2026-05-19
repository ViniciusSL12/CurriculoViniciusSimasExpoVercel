import React from 'react';

import { EmptyState } from '@/components/EmptyState';
import { ExperienceCard } from '@/components/ExperienceCard';
import { Screen } from '@/components/Screen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useResumeData } from '@/hooks/useResumeData';

export default function ProfissionalScreen() {
  const { data, loading } = useResumeData();

  return (
    <Screen title="Experiencia Profissional" subtitle="Carreira e responsabilidades" actions={<ThemeToggle />}>
      {loading ? <EmptyState title="Carregando dados..." /> : null}
      {!loading && !data ? <EmptyState title="Sem dados" description="Configure o Back4App." /> : null}
      {!loading && data ? (
        <>
          {data.professional.map((item) => (
            <ExperienceCard key={item.id} item={item} />
          ))}
        </>
      ) : null}
    </Screen>
  );
}
