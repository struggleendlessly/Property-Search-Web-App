import { useState, useEffect } from 'react';
import { Property } from '../types/property';

interface PropertyState {
  properties: Property[];
  loading: boolean;
  error: string | null;
}

const usePropertyState = () => {
  const [state, setState] = useState<PropertyState>({
    properties: [],
    loading: false,
    error: null,
  });

  const fetchProperties = async () => {
    setState({ ...state, loading: true });
    try {
      const response = await fetch('/api/properties'); // Adjust the API endpoint as needed
      if (!response.ok) {
        throw new Error('Failed to fetch properties');
      }
      const data = await response.json();
      setState({ properties: data, loading: false, error: null });
    } catch (error) {
      setState({ ...state, loading: false, error: error.message });
    }
  };

  const addProperty = async (newProperty: Property) => {
    setState({ ...state, loading: true });
    try {
      const response = await fetch('/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProperty),
      });
      if (!response.ok) {
        throw new Error('Failed to add property');
      }
      await fetchProperties(); // Refresh the property list
    } catch (error) {
      setState({ ...state, loading: false, error: error.message });
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return {
    state,
    addProperty,
  };
};

export default usePropertyState;