import { Property } from '../services/api';

export const demoProperties: Property[] = [
  {
    id: '1',
    address: '123 Oak Street, Downtown',
    type: 'house',
    description: 'Beautiful 3-bedroom family home with modern amenities. Features include hardwood floors, updated kitchen, and a spacious backyard perfect for entertaining.',
    price: 450000,
    spaces: [
      { id: '1', type: 'bedroom', description: 'Master Suite', size: 18 },
      { id: '2', type: 'bedroom', description: 'Guest Bedroom', size: 14 },
      { id: '3', type: 'bedroom', description: 'Kids Room', size: 12 },
      { id: '4', type: 'kitchen', description: 'Modern Kitchen', size: 16 },
      { id: '5', type: 'living', description: 'Living Room', size: 22 },
      { id: '6', type: 'bathroom', description: 'Master Bath', size: 8 },
      { id: '7', type: 'bathroom', description: 'Guest Bath', size: 6 }
    ]
  },
  {
    id: '2',
    address: '456 Maple Avenue, Suburbs',
    type: 'condo',
    description: 'Luxury 2-bedroom condo with city views. Includes gym access, pool, and secure parking. Perfect for professionals or small families.',
    price: 320000,
    spaces: [
      { id: '8', type: 'bedroom', description: 'Primary Bedroom', size: 16 },
      { id: '9', type: 'bedroom', description: 'Secondary Bedroom', size: 12 },
      { id: '10', type: 'kitchen', description: 'Open Concept Kitchen', size: 14 },
      { id: '11', type: 'living', description: 'Great Room', size: 20 },
      { id: '12', type: 'bathroom', description: 'Full Bath', size: 7 }
    ]
  },
  {
    id: '3',
    address: '789 Pine Road, Countryside',
    type: 'house',
    description: 'Spacious 4-bedroom country home on 2 acres. Features include a wrap-around porch, barn, and stunning mountain views.',
    price: 650000,
    spaces: [
      { id: '13', type: 'bedroom', description: 'Master Bedroom', size: 20 },
      { id: '14', type: 'bedroom', description: 'Guest Room 1', size: 15 },
      { id: '15', type: 'bedroom', description: 'Guest Room 2', size: 15 },
      { id: '16', type: 'bedroom', description: 'Office/Bedroom', size: 14 },
      { id: '17', type: 'kitchen', description: 'Country Kitchen', size: 18 },
      { id: '18', type: 'living', description: 'Family Room', size: 25 },
      { id: '19', type: 'dining', description: 'Formal Dining', size: 16 },
      { id: '20', type: 'bathroom', description: 'Master Bath', size: 10 },
      { id: '21', type: 'bathroom', description: 'Hall Bath', size: 8 }
    ]
  },
  {
    id: '4',
    address: '321 Elm Street, City Center',
    type: 'apartment',
    description: 'Modern 1-bedroom apartment in the heart of the city. Walking distance to restaurants, shops, and public transportation.',
    price: 280000,
    spaces: [
      { id: '22', type: 'bedroom', description: 'Bedroom', size: 12 },
      { id: '23', type: 'kitchen', description: 'Efficient Kitchen', size: 10 },
      { id: '24', type: 'living', description: 'Living Area', size: 16 },
      { id: '25', type: 'bathroom', description: 'Bathroom', size: 6 }
    ]
  },
  {
    id: '5',
    address: '654 Birch Lane, Lakeside',
    type: 'house',
    description: 'Waterfront 3-bedroom home with private dock and boat house. Perfect for water enthusiasts and nature lovers.',
    price: 750000,
    spaces: [
      { id: '26', type: 'bedroom', description: 'Master Suite', size: 22 },
      { id: '27', type: 'bedroom', description: 'Guest Bedroom', size: 16 },
      { id: '28', type: 'bedroom', description: 'Bunk Room', size: 18 },
      { id: '29', type: 'kitchen', description: 'Gourmet Kitchen', size: 20 },
      { id: '30', type: 'living', description: 'Great Room', size: 28 },
      { id: '31', type: 'dining', description: 'Dining Room', size: 18 },
      { id: '32', type: 'bathroom', description: 'Master Bath', size: 12 },
      { id: '33', type: 'bathroom', description: 'Guest Bath', size: 8 },
      { id: '34', type: 'outdoor', description: 'Deck', size: 35 }
    ]
  }
];

export const propertyTypes = ['house', 'apartment', 'condo', 'land'];
export const spaceTypes = ['bedroom', 'kitchen', 'living', 'dining', 'bathroom', 'office', 'outdoor', 'garage', 'basement']; 