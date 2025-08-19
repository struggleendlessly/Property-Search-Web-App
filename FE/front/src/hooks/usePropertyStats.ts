import { useState, useEffect, useCallback } from 'react';
import { statsApi, PropertyStats } from '../services/api.ts';

interface UsePropertyStatsReturn {
  stats: PropertyStats | null;
  loading: boolean;
  error: string | null;
  refreshStats: () => Promise<void>;
}

export const usePropertyStats = (): UsePropertyStatsReturn => {
  const [stats, setStats] = useState<PropertyStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await statsApi.getPropertyStats();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load statistics');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load stats on mount
  useEffect(() => {
    refreshStats();
  }, [refreshStats]);

  return {
    stats,
    loading,
    error,
    refreshStats,
  };
}; 