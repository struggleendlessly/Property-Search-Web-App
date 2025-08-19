import { useState, useEffect, useCallback } from 'react';
import { propertiesApi, Property, PropertyFilters } from '../services/api.ts';

interface UsePropertiesReturn {
  properties: Property[];
  loading: boolean;
  error: string | null;
  searchProperties: (filters: PropertyFilters) => Promise<void>;
  refreshProperties: () => Promise<void>;
  addProperty: (property: Property) => Promise<void>;
}

export const useProperties = (): UsePropertiesReturn => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const coerceToArray = (data: unknown): Property[] => {
    if (Array.isArray(data)) return data as Property[];
    if (data && typeof data === 'object' && 'items' in (data as any)) {
      const items = (data as any).items;
      return Array.isArray(items) ? (items as Property[]) : [];
    }
    return [];
  };

  const searchProperties = useCallback(async (filters: PropertyFilters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await propertiesApi.getProperties(filters);
      setProperties(coerceToArray(data));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setProperties([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshProperties = useCallback(async () => {
    await searchProperties({});
  }, [searchProperties]);

  const addProperty = useCallback(async (property: Property) => {
    setLoading(true);
    setError(null);
    try {
      await propertiesApi.createProperty(property);
      await refreshProperties(); // Refresh the list after adding
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add property');
    } finally {
      setLoading(false);
    }
  }, [refreshProperties]);

  // Load properties on mount
  useEffect(() => {
    refreshProperties();
  }, [refreshProperties]);

  return {
    properties,
    loading,
    error,
    searchProperties,
    refreshProperties,
    addProperty,
  };
}; 