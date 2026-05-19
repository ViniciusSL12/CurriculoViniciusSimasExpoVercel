import React from 'react';

import { EmptyState } from '@/components/EmptyState';
import { ProjectCard } from '@/components/ProjectCard';
import { Screen } from '@/components/Screen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useResumeData } from '@/hooks/useResumeData';

export default function ProjetosScreen() {
  const { data, loading } = useResumeData();

  return (
    <Screen title="Projetos" subtitle="Entregas e estudos" actions={<ThemeToggle />}>
      {loading ? <EmptyState title="Carregando dados..." /> : null}
      {!loading && !data ? <EmptyState title="Sem dados" description="Configure o Back4App." /> : null}
      {!loading && data ? (
        <>
          {data.projects.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </>
      ) : null}
    </Screen>
  );
}
