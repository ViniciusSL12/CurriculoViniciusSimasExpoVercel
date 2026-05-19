import { useCallback, useEffect, useState } from 'react';

import { fetchResume } from '@/lib/resumeApi';
import { ResumeData } from '@/types/resume';

export function useResumeData() {
  const [data, setData] = useState<ResumeData | null>(null);
  const [source, setSource] = useState<'backend' | 'error'>('backend');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchResume();
      setData(result.data);
      setSource(result.source);
    } catch (err) {
      setError('Nao foi possivel carregar os dados agora.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    data,
    source,
    loading,
    error,
    refresh: load,
  };
}
