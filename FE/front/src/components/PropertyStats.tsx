import React from 'react';
import { usePropertyStats } from '../hooks/usePropertyStats.ts';

const PropertyStats: React.FC = () => {
  const { stats, loading, error } = usePropertyStats();

  if (loading) {
    return (
      <div className="card animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-red-50 border-red-200">
        <p className="text-red-600 text-sm">Error loading statistics: {error}</p>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="card bg-gradient-to-r from-blue-50 to-indigo-50">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Property Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-600">{stats.totalProperties}</div>
          <div className="text-sm text-gray-600">Total Properties</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-600">
            ${stats.averagePrice.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Average Price</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-600">
            {stats.averageSpaceSize}m²
          </div>
          <div className="text-sm text-gray-600">Avg Space Size</div>
        </div>
      </div>
      
      {Object.keys(stats.propertyTypes).length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Property Types</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(stats.propertyTypes).map(([type, count]) => (
              <span
                key={type}
                className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full"
              >
                {type}: {count}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyStats; 