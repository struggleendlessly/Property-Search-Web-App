import React, { useState, useCallback } from 'react';
import { useProperties } from '../hooks/useProperties.ts';
import { PropertyFilters } from '../services/api.ts';
import { debounce } from '../utils/debounce.ts';
import { validateSearchFilters } from '../utils/validation.ts';
import PropertyCard from './PropertyCard.tsx';
import PropertyStats from './PropertyStats.tsx';

const PropertySearch: React.FC = () => {
  const { properties, loading, error, searchProperties } = useProperties();
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((searchFilters: PropertyFilters) => {
      searchProperties(searchFilters);
    }, 500),
    [searchProperties]
  );

  // Handle filter changes with debouncing
  const handleFilterChange = (key: keyof PropertyFilters, value: string | number) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Validate filters
    const validation = validateSearchFilters(newFilters);
    setValidationErrors(validation?.errors || []);
    
    if (validation?.isValid) {
      debouncedSearch(newFilters);
    }
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateSearchFilters(filters);
    setValidationErrors(validation?.errors || []);
    
    if (validation?.isValid) {
      searchProperties(filters);
    }
  };

  // Clear all filters
  const clearFilters = () => {
    const clearedFilters = {};
    setFilters(clearedFilters);
    setValidationErrors([]);
    searchProperties(clearedFilters);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Statistics Section */}
      <div className="mb-8">
        <PropertyStats />
      </div>

      {/* Search Form */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Search Properties</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4" aria-label="Property Search Form">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-2">
                Property Type
              </label>
              <select
                id="propertyType"
                value={filters.type || ''}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="input-field"
                aria-describedby="type-help"
              >
                <option value="">All Types</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="condo">Condo</option>
                <option value="land">Land</option>
              </select>
              <p id="type-help" className="mt-1 text-sm text-gray-500">
                Filter by property type
              </p>
            </div>

            <div>
              <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700 mb-2">
                Min Price
              </label>
              <input
                type="number"
                id="minPrice"
                value={filters.min_price || ''}
                onChange={(e) => handleFilterChange('min_price', e.target.value ? parseInt(e.target.value) : '')}
                placeholder="0"
                min="0"
                className="input-field"
                aria-describedby="min-price-help"
              />
              <p id="min-price-help" className="mt-1 text-sm text-gray-500">
                Minimum price in USD
              </p>
            </div>

            <div>
              <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700 mb-2">
                Max Price
              </label>
              <input
                type="number"
                id="maxPrice"
                value={filters.max_price || ''}
                onChange={(e) => handleFilterChange('max_price', e.target.value ? parseInt(e.target.value) : '')}
                placeholder="1000000"
                min="0"
                className="input-field"
                aria-describedby="max-price-help"
              />
              <p id="max-price-help" className="mt-1 text-sm text-gray-500">
                Maximum price in USD
              </p>
            </div>
          </div>

          {/* Validation Errors */}
          {validationErrors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <ul className="text-red-600 text-sm space-y-1">
                {validationErrors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-primary">
              Search
            </button>
            <button
              type="button"
              onClick={clearFilters}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </form>
      </div>

      {/* View Mode Toggle */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">
          Results ({properties.length})
        </h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">View:</span>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-600'}`}
            aria-label="Grid view"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-600'}`}
            aria-label="List view"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <p className="mt-2 text-gray-600">Searching properties...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="card bg-red-50 border-red-200">
          <p className="text-red-600">Error: {error}</p>
        </div>
      )}

      {/* Results */}
      {!loading && !error && (
        <>
          {(!Array.isArray(properties) || properties.length === 0) ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search again.</p>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {properties.map((property) => (
                <PropertyCard key={String(property.id)} property={property} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PropertySearch;