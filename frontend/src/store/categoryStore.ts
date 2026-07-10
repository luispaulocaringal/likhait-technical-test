import { create } from "zustand";
import { Category } from "../types";
import { fetchCategories, createCategory } from "../services/api";

interface CategoryStore {
  categories: Category[];
  fetchCategories: () => Promise<void>;
  addCategory: (name: string) => Promise<void>;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: [],
  fetchCategories: async () => {
    const data = await fetchCategories();
    set({ categories: data });
  },
  addCategory: async (name: string) => {
    const createdCategory = await createCategory(name);
    set((state) => ({ categories: [...state.categories, createdCategory] }));
  },
}));