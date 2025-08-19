interface Property {
  id: string;
  address: string;
  type: string;
  description: string;
  price: number;
  spaces: Space[];
}

interface Space {
  id: string;
  name: string;
  size: number;
  type: string;
}