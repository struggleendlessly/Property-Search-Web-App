import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import PropertySearch from './PropertySearch';
import { useProperties } from '../hooks/useProperties';

// Mock the hooks
jest.mock('../hooks/useProperties');
jest.mock('../hooks/usePropertyStats');

const mockUseProperties = useProperties as jest.MockedFunction<typeof useProperties>;

// Mock the PropertyStats component
jest.mock('./PropertyStats', () => {
  return function MockPropertyStats() {
    return <div data-testid="property-stats">Property Stats</div>;
  };
});

// Mock the PropertyCard component
jest.mock('./PropertyCard', () => {
  return function MockPropertyCard({ property }: { property: any }) {
    return <div data-testid="property-card">{property.address}</div>;
  };
});

const mockProperties = [
  {
    id: '1',
    address: '123 Main St',
    type: 'house',
    description: 'Beautiful family home',
    price: 500000,
    spaces: [
      { type: 'bedroom', description: 'Master suite', size: 20 },
      { type: 'kitchen', description: 'Modern kitchen', size: 15 }
    ]
  },
  {
    id: '2',
    address: '456 Oak Ave',
    type: 'apartment',
    description: 'Cozy apartment',
    price: 300000,
    spaces: [
      { type: 'bedroom', description: 'Bedroom', size: 12 },
      { type: 'living', description: 'Living room', size: 18 }
    ]
  }
];

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('PropertySearch', () => {
  beforeEach(() => {
    mockUseProperties.mockReturnValue({
      properties: mockProperties,
      loading: false,
      error: null,
      searchProperties: jest.fn(),
      refreshProperties: jest.fn(),
      addProperty: jest.fn(),
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders search form with all fields', () => {
    renderWithRouter(<PropertySearch />);
    
    expect(screen.getByLabelText(/Property Type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Min Price/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Max Price/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Clear Filters/i })).toBeInTheDocument();
  });

  it('displays property statistics', () => {
    renderWithRouter(<PropertySearch />);
    
    expect(screen.getByTestId('property-stats')).toBeInTheDocument();
  });

  it('shows loading state when loading', () => {
    mockUseProperties.mockReturnValue({
      properties: [],
      loading: true,
      error: null,
      searchProperties: jest.fn(),
      refreshProperties: jest.fn(),
      addProperty: jest.fn(),
    });

    renderWithRouter(<PropertySearch />);
    
    expect(screen.getByText(/Searching properties/i)).toBeInTheDocument();
  });

  it('shows error state when there is an error', () => {
    mockUseProperties.mockReturnValue({
      properties: [],
      loading: false,
      error: 'Failed to fetch properties',
      searchProperties: jest.fn(),
      refreshProperties: jest.fn(),
      addProperty: jest.fn(),
    });

    renderWithRouter(<PropertySearch />);
    
    expect(screen.getByText(/Error: Failed to fetch properties/i)).toBeInTheDocument();
  });

  it('displays properties in grid view by default', () => {
    renderWithRouter(<PropertySearch />);
    
    expect(screen.getByText('123 Main St')).toBeInTheDocument();
    expect(screen.getByText('456 Oak Ave')).toBeInTheDocument();
    expect(screen.getByText(/Results \(2\)/i)).toBeInTheDocument();
  });

  it('allows switching between grid and list view', () => {
    renderWithRouter(<PropertySearch />);
    
    const listViewButton = screen.getByLabelText(/List view/i);
    fireEvent.click(listViewButton);
    
    expect(listViewButton).toHaveClass('bg-primary-100');
  });

  it('filters properties by type', async () => {
    const mockSearchProperties = jest.fn();
    mockUseProperties.mockReturnValue({
      properties: mockProperties,
      loading: false,
      error: null,
      searchProperties: mockSearchProperties,
      refreshProperties: jest.fn(),
      addProperty: jest.fn(),
    });

    renderWithRouter(<PropertySearch />);
    
    const typeSelect = screen.getByLabelText(/Property Type/i);
    fireEvent.change(typeSelect, { target: { value: 'house' } });
    
    await waitFor(() => {
      expect(mockSearchProperties).toHaveBeenCalledWith({ type: 'house' });
    });
  });

  it('filters properties by price range', async () => {
    const mockSearchProperties = jest.fn();
    mockUseProperties.mockReturnValue({
      properties: mockProperties,
      loading: false,
      error: null,
      searchProperties: mockSearchProperties,
      refreshProperties: jest.fn(),
      addProperty: jest.fn(),
    });

    renderWithRouter(<PropertySearch />);
    
    const minPriceInput = screen.getByLabelText(/Min Price/i);
    const maxPriceInput = screen.getByLabelText(/Max Price/i);
    
    fireEvent.change(minPriceInput, { target: { value: '200000' } });
    fireEvent.change(maxPriceInput, { target: { value: '600000' } });
    
    await waitFor(() => {
      expect(mockSearchProperties).toHaveBeenCalledWith({
        min_price: 200000,
        max_price: 600000
      });
    });
  });

  it('clears all filters when clear button is clicked', () => {
    const mockSearchProperties = jest.fn();
    mockUseProperties.mockReturnValue({
      properties: mockProperties,
      loading: false,
      error: null,
      searchProperties: mockSearchProperties,
      refreshProperties: jest.fn(),
      addProperty: jest.fn(),
    });

    renderWithRouter(<PropertySearch />);
    
    const clearButton = screen.getByRole('button', { name: /Clear Filters/i });
    fireEvent.click(clearButton);
    
    expect(mockSearchProperties).toHaveBeenCalledWith({});
  });

  it('shows no results message when no properties match filters', () => {
    mockUseProperties.mockReturnValue({
      properties: [],
      loading: false,
      error: null,
      searchProperties: jest.fn(),
      refreshProperties: jest.fn(),
      addProperty: jest.fn(),
    });

    renderWithRouter(<PropertySearch />);
    
    expect(screen.getByText(/No properties found matching your criteria/i)).toBeInTheDocument();
  });

  it('validates price range inputs', async () => {
    renderWithRouter(<PropertySearch />);
    
    const minPriceInput = screen.getByLabelText(/Min Price/i);
    const maxPriceInput = screen.getByLabelText(/Max Price/i);
    
    // Set invalid price range (min > max)
    fireEvent.change(minPriceInput, { target: { value: '600000' } });
    fireEvent.change(maxPriceInput, { target: { value: '400000' } });
    
    await waitFor(() => {
      expect(screen.getByText(/Minimum price cannot be greater than maximum price/i)).toBeInTheDocument();
    });
  });
}); 