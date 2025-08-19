import axios from 'axios';

const API_BASE_URL = 'http://localhost:5057';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export interface Property {
  id?: string;
  address: string;
  type: string;
  description: string;
  price: number;
  spaces?: Space[];
}

export interface Space {
  id?: string;
  type: string;
  description: string;
  size: number;
}

export interface PropertyFilters {
  type?: string;
  min_price?: number;
  max_price?: number;
}

export interface SpaceFilters {
  property_id?: string;
  type?: string;
  min_size?: number;
}

export interface PropertyStats {
  totalProperties: number;
  averagePrice: number;
  averageSpaceSize: number;
  propertyTypes: { [key: string]: number };
}

// Properties API
export const propertiesApi = {
  // Get all properties with optional filters
  getProperties: async (filters?: PropertyFilters) => {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.min_price !== undefined) params.append('min_price', String(filters.min_price));
    if (filters?.max_price !== undefined) params.append('max_price', String(filters.max_price));
    
    const qs = params.toString();
    const url = qs ? `/api/properties?${qs}` : '/api/properties';
    const response = await api.get(url);

    // Normalize: support array or paginated object { items, total, ... }
    const data = response.data;
    const items = Array.isArray(data) ? data : (data?.items ?? []);
    return items as Property[];
  },

  // Get a single property by ID
  getProperty: async (id: string) => {
    const response = await api.get(`/api/properties/${id}`);
    return response.data as Property;
  },

  // Create a new property
  createProperty: async (property: Property) => {
    const response = await api.post('/api/properties', property);
    return response.data as Property;
  },
};

// Spaces API
export const spacesApi = {
  // Get spaces with optional filters
  getSpaces: async (filters?: SpaceFilters) => {
    const params = new URLSearchParams();
    if (filters?.property_id) params.append('property_id', filters.property_id);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.min_size !== undefined) params.append('min_size', String(filters.min_size));
    
    const qs = params.toString();
    const url = qs ? `/api/spaces?${qs}` : '/api/spaces';
    const response = await api.get(url);
    return response.data as Space[];
  },
};

// Stats API (aggregated feature)
export const statsApi = {
  // Get property statistics
  getPropertyStats: async () => {
    try {
      // Calculate stats from the properties endpoint (normalized)
      const properties = await propertiesApi.getProperties();
      
      const totalProperties = properties.length;
      const averagePrice = properties.length > 0 
        ? properties.reduce((sum, p) => sum + (p.price ?? 0), 0) / properties.length 
        : 0;
      
      const allSpaces = properties.flatMap(p => p.spaces || []);
      const averageSpaceSize = allSpaces.length > 0 
        ? allSpaces.reduce((sum, s) => sum + (s.size ?? 0), 0) / allSpaces.length 
        : 0;
      
      const propertyTypes = properties.reduce((acc, p) => {
        const key = (p.type || 'unknown').toLowerCase();
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {} as { [key: string]: number });
      
      return {
        totalProperties,
        averagePrice: Math.round(averagePrice),
        averageSpaceSize: Math.round(averageSpaceSize * 10) / 10,
        propertyTypes,
      } as PropertyStats;
    } catch (error) {
      console.error('Error calculating stats:', error);
      return {
        totalProperties: 0,
        averagePrice: 0,
        averageSpaceSize: 0,
        propertyTypes: {},
      } as PropertyStats;
    }
  },
};

export default api; 