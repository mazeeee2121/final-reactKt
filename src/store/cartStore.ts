import { create } from "zustand";
import type { OrderItem } from "../types";

interface CartState {
  items: OrderItem[];
  add: (productId: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],  

  add: (productId) =>
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.product_id === productId
      );

      if (existingItem) {
        const updatedItems = state.items.map((item) =>
          item.product_id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return { items: updatedItems };
      }

      const newItem: OrderItem = { product_id: productId, quantity: 1 };
      return { items: [...state.items, newItem] };
    }),

  remove: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.product_id !== productId),
    })),

  clear: () => set({ items: [] }),
}));

export const selectTotal = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);