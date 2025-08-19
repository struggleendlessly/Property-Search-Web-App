import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { propertiesApi, Property, Space } from '../services/api.ts';

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [spaceFilter, setSpaceFilter] = useState<string>('');
  const [filteredSpaces, setFilteredSpaces] = useState<Space[]>([]);

  useEffect(() => {
    const fetchPropertyDetails = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await propertiesApi.getProperty(id);
        setProperty(data);
        setFilteredSpaces(data.spaces || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch property details');
      } finally {
        setLoading(false);
      }
    };

    fetchPropertyDetails();
  }, [id]);

  useEffect(() => {
    if (property?.spaces) {
      if (spaceFilter) {
        setFilteredSpaces(
          property.spaces.filter(space =>
            space.type.toLowerCase().includes(spaceFilter.toLowerCase()) ||
            space.description.toLowerCase().includes(spaceFilter.toLowerCase())
          )
        );
      } else {
        setFilteredSpaces(property.spaces);
      }
    }
  }, [spaceFilter, property?.spaces]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getPropertyTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      house: 'bg-green-100 text-green-800',
      apartment: 'bg-blue-100 text-blue-800',
      condo: 'bg-purple-100 text-purple-800',
      land: 'bg-yellow-100 text-yellow-800',
    };
    return colors[type.toLowerCase()] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <p className="mt-2 text-gray-600">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="card bg-red-50 border-red-200">
          <h2 className="text-xl font-semibold text-red-800 mb-2">Error</h2>
          <p className="text-red-600">{error}</p>
          <Link to="/" className="btn-primary mt-4 inline-block">
            Back to Search
          </Link>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="card text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Property Not Found</h2>
          <p className="text-gray-600 mb-4">The property you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">
            Back to Search
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back Navigation */}
      <div className="mb-6">
        <Link to="/" className="text-primary-600 hover:text-primary-700 flex items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Search
        </Link>
      </div>

      {/* Property Header */}
      <div className="card mb-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{property.address}</h1>
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${getPropertyTypeColor(property.type)}`}>
              {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
            </span>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary-600">
              {formatPrice(property.price)}
            </div>
          </div>
        </div>
        
        <p className="text-gray-600 text-lg leading-relaxed">{property.description}</p>
      </div>

      {/* Spaces Section */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Spaces ({property.spaces?.length || 0})
          </h2>
          
          {/* Space Filter */}
          <div className="flex items-center space-x-3">
            <label htmlFor="spaceFilter" className="text-sm font-medium text-gray-700">
              Filter:
            </label>
            <input
              type="text"
              id="spaceFilter"
              value={spaceFilter}
              onChange={(e) => setSpaceFilter(e.target.value)}
              placeholder="Filter spaces..."
              className="input-field w-48"
            />
          </div>
        </div>

        {property.spaces && property.spaces.length > 0 ? (
          <div className="space-y-4">
            {filteredSpaces.map((space, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {space.type.charAt(0).toUpperCase() + space.type.slice(1)}
                    </h3>
                    <p className="text-gray-600 mb-2">{space.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                        </svg>
                        {space.size}m²
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredSpaces.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No spaces match your filter criteria.
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No spaces defined for this property.
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetail;