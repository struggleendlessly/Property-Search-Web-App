export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const validateProperty = (property: any): ValidationResult => {
  const errors: string[] = [];

  // Address validation
  if (!property.address || property.address.trim().length === 0) {
    errors.push('Address is required');
  } else if (property.address.trim().length < 5) {
    errors.push('Address must be at least 5 characters long');
  }

  // Type validation
  if (!property.type || property.type.trim().length === 0) {
    errors.push('Property type is required');
  }

  // Description validation
  if (!property.description || property.description.trim().length === 0) {
    errors.push('Description is required');
  } else if (property.description.trim().length < 10) {
    errors.push('Description must be at least 10 characters long');
  }

  // Price validation
  if (!property.price || isNaN(property.price)) {
    errors.push('Valid price is required');
  } else if (property.price <= 0) {
    errors.push('Price must be greater than 0');
  } else if (property.price > 10000000) {
    errors.push('Price must be less than 10,000,000');
  }

  // Spaces validation (optional)
  if (property.spaces && Array.isArray(property.spaces)) {
    property.spaces.forEach((space: any, index: number) => {
      if (!space.type || space.type.trim().length === 0) {
        errors.push(`Space ${index + 1}: Type is required`);
      }
      if (!space.description || space.description.trim().length === 0) {
        errors.push(`Space ${index + 1}: Description is required`);
      }
      if (!space.size || isNaN(space.size) || space.size <= 0) {
        errors.push(`Space ${index + 1}: Valid size is required`);
      }
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const sanitizeInput = (input: string): string => {
  // Remove potentially dangerous HTML tags and scripts
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim();
};

export const validateSearchFilters = (filters: any): ValidationResult => {
  const errors: string[] = [];

  if (filters.min_price && filters.max_price) {
    if (parseFloat(filters.min_price) > parseFloat(filters.max_price)) {
      errors.push('Minimum price cannot be greater than maximum price');
    }
  }

  if (filters.min_price && parseFloat(filters.min_price) < 0) {
    errors.push('Minimum price cannot be negative');
  }

  if (filters.max_price && parseFloat(filters.max_price) < 0) {
    errors.push('Maximum price cannot be negative');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}; 