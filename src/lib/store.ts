"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product } from "@/lib/data";

export type CartItem = {
  id: string;
  product: Product;
  shade: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  wishlist: string[];

  addToCart: (product: Product, shade: string, quantity?: number) => void;
  removeFromCart: (id: string, shade: string) => void;
  updateQuantity: (id: string, shade: string, quantity: number) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickView: (product: Product | null) => void;
  toggleWishlist: (id: string) => void;

  subtotal: () => number;
  count: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      isSearchOpen: false,
      quickViewProduct: null,
      wishlist: [],

      addToCart: (product, shade, quantity = 1) => {
        const existing = get().items.find(
          (i) => i.id === product.id && i.shade === shade
        );
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === product.id && i.shade === shade
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          });
        } else {
          set({
            items: [
              ...get().items,
              { id: product.id, product, shade, quantity },
            ],
          });
        }
        set({ isCartOpen: true });
      },

      removeFromCart: (id, shade) => {
        set({
          items: get().items.filter(
            (i) => !(i.id === id && i.shade === shade)
          ),
        });
      },

      updateQuantity: (id, shade, quantity) => {
        if (quantity < 1) return;
        set({
          items: get().items.map((i) =>
            i.id === id && i.shade === shade ? { ...i, quantity } : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),
      setCartOpen: (open) => set({ isCartOpen: open }),
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setQuickView: (product) => set({ quickViewProduct: product }),
      toggleWishlist: (id) => {
        const wl = get().wishlist;
        set({
          wishlist: wl.includes(id)
            ? wl.filter((w) => w !== id)
            : [...wl, id],
        });
      },

      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: "luxbeauty-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        wishlist: state.wishlist,
      }),
    }
  )
);

export const formatINR = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
