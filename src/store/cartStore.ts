import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../data/products";

export interface CartItem {
  id: string; // Unique string composite: productId-size-sauce-toppings
  product: Product;
  quantity: number;
  size: "regular" | "big_mood";
  sauce: "mayo_cay" | "wasabi_mayo" | "teriyaki" | "chipotle" | "none";
  toppings: string[];
  customPrice: number; // Unit price including upgrades
}

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (
    product: Product,
    quantity: number,
    size: CartItem["size"],
    sauce: CartItem["sauce"],
    toppings: string[]
  ) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// Custom pricing helpers
export const TOPPING_PRICES: Record<string, number> = {
  avocado: 10000,
  cheese: 10000,
  caviar: 15000,
  tempura_shrimp: 20000,
  crispy_chicken: 15000,
};

export const TOPPING_LABELS: Record<string, string> = {
  avocado: "Bơ sáp (+10k)",
  cheese: "Phô mai sợi (+10k)",
  caviar: "Trứng cá chuồn (+15k)",
  tempura_shrimp: "Tôm Tempura (+20k)",
  crispy_chicken: "Gà Crispy (+15k)",
};

export const SAUCE_LABELS: Record<CartItem["sauce"], string> = {
  mayo_cay: "Sốt Mayo Cay",
  wasabi_mayo: "Sốt Wasabi Mayo",
  teriyaki: "Sốt Teriyaki",
  chipotle: "Sốt Chipotle",
  none: "Không sốt",
};

export const SIZE_LABELS: Record<CartItem["size"], string> = {
  regular: "Regular Size",
  big_mood: "Big Mood Size (+20k)",
};

export const calculateItemUnitPrice = (
  basePrice: number,
  size: CartItem["size"],
  toppings: string[]
): number => {
  let price = basePrice;
  if (size === "big_mood") {
    price += 20000;
  }
  toppings.forEach((topping) => {
    price += TOPPING_PRICES[topping] || 0;
  });
  return price;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),

      addItem: (product, quantity, size, sauce, toppings) => {
        const sortedToppings = [...toppings].sort();
        const id = `${product.id}-${size}-${sauce}-${sortedToppings.join(",")}`;
        const customPrice = calculateItemUnitPrice(product.price, size, sortedToppings);

        set((state) => {
          const existingIndex = state.items.findIndex((item) => item.id === id);
          if (existingIndex > -1) {
            const updatedItems = [...state.items];
            updatedItems[existingIndex].quantity += quantity;
            return { items: updatedItems, isCartOpen: true }; // Automatically open cart on add
          } else {
            return {
              items: [
                ...state.items,
                {
                  id,
                  product,
                  quantity,
                  size,
                  sauce,
                  toppings: sortedToppings,
                  customPrice,
                },
              ],
              isCartOpen: true, // Automatically open cart on add
            };
          }
        });
      },

      removeItem: (cartItemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== cartItemId),
        }));
      },

      updateQuantity: (cartItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartItemId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.id === cartItemId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((sum, item) => sum + item.customPrice * item.quantity, 0);
      },
    }),
    {
      name: "sushitaco-cart-storage",
      partialize: (state) => ({ items: state.items }), // Only persist items, not UI states
    }
  )
);
