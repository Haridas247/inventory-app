export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  lowStockThreshold: number;
  description?: string;
  createdAt: string;
}

export interface RootState {
  products: ProductState;
}

export interface ProductState {
  items: Product[];
}

export type Category =
  | 'All'
  | 'Electronics'
  | 'Clothing'
  | 'Food'
  | 'Tools'
  | 'Other';

export const CATEGORIES: Category[] = [
  'All',
  'Electronics',
  'Clothing',
  'Food',
  'Tools',
  'Other',
];
