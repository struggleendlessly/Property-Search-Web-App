import React from 'react';
import PropertySearch from '../components/PropertySearch.tsx';

const SearchPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Property Search</h1>
          <p className="mt-2 text-gray-600">
            Find your perfect property with our advanced search and filtering options
          </p>
        </div>
      </div>
      
      <PropertySearch />
    </div>
  );
};

export default SearchPage;