import React from 'react';
import { Property } from '../services/api.ts';
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  // Add defensive checks
  if (!property) {
    return null;
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price || 0);
  };

  const getPropertyTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      house: 'bg-green-100 text-green-800',
      apartment: 'bg-blue-100 text-blue-800',
      condo: 'bg-purple-100 text-purple-800',
      land: 'bg-yellow-100 text-yellow-800',
    };
    return colors[type?.toLowerCase()] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex justify-between items-start mb-3">
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPropertyTypeColor(property.type)}`}>
          {property.type?.charAt(0).toUpperCase() + property.type?.slice(1) || 'Unknown'}
        </span>
        <div className="text-right">
          <div className="text-lg font-bold text-primary-600">
            {formatPrice(property.price)}
          </div>
        </div>
      </div>
      
      <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
        {property.address || 'No address provided'}
      </h3>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {property.description || 'No description available'}
      </p>
      
      {property.spaces && property.spaces.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>Spaces: {property.spaces.length}</span>
            <span>
              Total: {property.spaces.reduce((sum, space) => sum + space.size, 0)}m²
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {property.spaces.slice(0, 3).map((space, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                title={`${space.type}: ${space.description} (${space.size}m²)`}
              >
                {space.type}
              </span>
            ))}
            {property.spaces.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                +{property.spaces.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
      
      <Link
        to={`/property/${property.id}`}
        className="btn-primary w-full text-center block"
        aria-label={`View details for ${property.address}`}
      >
        View Details
      </Link>
    </div>
  );
};

export default PropertyCard; 