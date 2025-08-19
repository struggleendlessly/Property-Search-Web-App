import React, { useState } from 'react';
import { Property, Space } from '../services/api.ts';
import { validateProperty, sanitizeInput } from '../utils/validation.ts';

interface PropertyFormProps {
  onSubmit: (property: Property) => void;
  loading?: boolean;
}

const PropertyForm: React.FC<PropertyFormProps> = ({ onSubmit, loading = false }) => {
  const [formData, setFormData] = useState<Property>({
    address: '',
    type: '',
    description: '',
    price: 0,
    spaces: [],
  });
  const [errors, setErrors] = useState<string[]>([]);

  const handleInputChange = (field: keyof Property, value: string | number) => {
    const sanitizedValue = typeof value === 'string' ? sanitizeInput(value) : value;
    setFormData(prev => ({ ...prev, [field]: sanitizedValue }));
    
    // Clear errors when user starts typing
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const handleSpaceChange = (index: number, field: keyof Space, value: string | number) => {
    const sanitizedValue = typeof value === 'string' ? sanitizeInput(value) : value;
    setFormData(prev => ({
      ...prev,
      spaces: prev.spaces?.map((space, i) => 
        i === index ? { ...space, [field]: sanitizedValue } : space
      ) || []
    }));
  };

  const addSpace = () => {
    setFormData(prev => ({
      ...prev,
      spaces: [...(prev.spaces || []), { type: '', description: '', size: 0 }]
    }));
  };

  const removeSpace = (index: number) => {
    setFormData(prev => ({
      ...prev,
      spaces: prev.spaces?.filter((_, i) => i !== index) || []
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validation = validateProperty(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Submit form
    onSubmit(formData);
  };

  const resetForm = () => {
    setFormData({
      address: '',
      type: '',
      description: '',
      price: 0,
      spaces: [],
    });
    setErrors([]);
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Property</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6" aria-label="Property Form">
        {/* Basic Property Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
              Address *
            </label>
            <input
              type="text"
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className="input-field"
              required
              aria-describedby="address-help"
            />
            <p id="address-help" className="mt-1 text-sm text-gray-500">
              Full property address
            </p>
          </div>

          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
              Property Type *
            </label>
            <select
              id="type"
              value={formData.type}
              onChange={(e) => handleInputChange('type', e.target.value)}
              className="input-field"
              required
            >
              <option value="">Select type</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="condo">Condo</option>
              <option value="land">Land</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            className="input-field"
            rows={3}
            required
            aria-describedby="description-help"
          />
          <p id="description-help" className="mt-1 text-sm text-gray-500">
            Detailed description of the property
          </p>
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
            Price (USD) *
          </label>
          <input
            type="number"
            id="price"
            value={formData.price || ''}
            onChange={(e) => handleInputChange('price', parseInt(e.target.value) || 0)}
            className="input-field"
            min="0"
            step="1000"
            required
            aria-describedby="price-help"
          />
          <p id="price-help" className="mt-1 text-sm text-gray-500">
            Property price in USD
          </p>
        </div>

        {/* Spaces Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-800">Spaces (Optional)</h3>
            <button
              type="button"
              onClick={addSpace}
              className="btn-secondary text-sm"
            >
              Add Space
            </button>
          </div>

          {formData.spaces && formData.spaces.length > 0 && (
            <div className="space-y-4">
              {formData.spaces.map((space, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-medium text-gray-700">Space {index + 1}</h4>
                    <button
                      type="button"
                      onClick={() => removeSpace(index)}
                      className="text-red-600 hover:text-red-800 text-sm"
                      aria-label={`Remove space ${index + 1}`}
                    >
                      Remove
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Type *
                      </label>
                      <input
                        type="text"
                        value={space.type}
                        onChange={(e) => handleSpaceChange(index, 'type', e.target.value)}
                        className="input-field"
                        placeholder="e.g., bedroom, kitchen"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Description *
                      </label>
                      <input
                        type="text"
                        value={space.description}
                        onChange={(e) => handleSpaceChange(index, 'description', e.target.value)}
                        className="input-field"
                        placeholder="e.g., master suite"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Size (m²) *
                      </label>
                      <input
                        type="number"
                        value={space.size || ''}
                        onChange={(e) => handleSpaceChange(index, 'size', parseFloat(e.target.value) || 0)}
                        className="input-field"
                        min="0"
                        step="0.1"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Validation Errors */}
        {errors.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <ul className="text-red-600 text-sm space-y-1">
              {errors.map((error, index) => (
                <li key={index}>• {error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Form Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Adding Property...' : 'Add Property'}
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="btn-secondary"
          >
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default PropertyForm;