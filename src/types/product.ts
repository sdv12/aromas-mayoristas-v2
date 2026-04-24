export interface Product {
  id: string;
  name: string;
  description?: string;
  retailPrice: number;
  wholesalePrice: number;
  category: string;
  image?: string;
  images?: string[];
  stock: number;
  featured?: boolean;
  discount?: number;
  isNew?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
