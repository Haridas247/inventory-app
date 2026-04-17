import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductState } from '../types';

const SEED_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'USB-C Cable',
    category: 'Electronics',
    quantity: 3,
    price: 12.99,
    lowStockThreshold: 5,
    description: 'Fast charging 2m cable',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Wireless Mouse',
    category: 'Electronics',
    quantity: 12,
    price: 29.99,
    lowStockThreshold: 5,
    description: 'Ergonomic 2.4GHz mouse',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Blue T-Shirt (L)',
    category: 'Clothing',
    quantity: 2,
    price: 19.99,
    lowStockThreshold: 10,
    description: '100% cotton',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Almonds 500g',
    category: 'Food',
    quantity: 25,
    price: 8.49,
    lowStockThreshold: 10,
    description: 'Raw unsalted almonds',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Screwdriver Set',
    category: 'Tools',
    quantity: 4,
    price: 34.99,
    lowStockThreshold: 5,
    description: '12-piece precision set',
    createdAt: new Date().toISOString(),
  },
];

const initialState: ProductState = {
  items: SEED_PRODUCTS,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.push(action.payload);
    },
    removeProduct: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) => {
      const product = state.items.find((p) => p.id === action.payload.id);
      if (product) {
        product.quantity = action.payload.quantity;
      }
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.items.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
  },
});

export const { addProduct, removeProduct, updateQuantity, updateProduct } =
  productSlice.actions;
export default productSlice.reducer;
