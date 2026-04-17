import { create } from 'zustand';
import { Category } from '../types';

interface FilterState {
  search: string;
  category: Category;
  setSearch: (search: string) => void;
  setCategory: (category: Category) => void;
  reset: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  search: '',
  category: 'All',
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  reset: () => set({ search: '', category: 'All' }),
}));
