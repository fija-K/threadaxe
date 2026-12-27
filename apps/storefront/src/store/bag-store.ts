"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GarmentSize } from "@/src/lib/catalog";

export type BagItem = {
  key: string;
  productId: string;
  slug: string;
  title: string;
  sku: string;
  size: GarmentSize;
  unitPricePaise: number;
  qty: number;
  isCustomPrint?: boolean;
  customDetails?: string;
};

type BagState = {
  items: BagItem[];
  wishlistIds: string[];
  isOpen: boolean;
  couponCode: string;
  prepaidSelected: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: Omit<BagItem, "qty">) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  toggleWishlist: (productId: string) => void;
  setCouponCode: (code: string) => void;
  setPrepaidSelected: (prepaid: boolean) => void;
  clearBag: () => void;
};

export const useBagStore = create<BagState>()(
  persist(
    (set) => ({
      items: [],
      wishlistIds: [],
      isOpen: false,
      couponCode: "",
      prepaidSelected: true,
      openBag: () => set({ isOpen: true }),
      closeBag: () => set({ isOpen: false }),
      addItem: (incoming) =>
        set((state) => {
          const existing = state.items.find((i) => i.key === incoming.key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.key === incoming.key ? { ...i, qty: i.qty + 1 } : i
              ),
            };
          }
          return {
            items: [...state.items, { ...incoming, qty: 1 }],
          };
        }),
      updateQty: (key, delta) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
            .filter((i) => i.qty > 0),
        })),
      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((i) => i.key !== key),
        })),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlistIds: state.wishlistIds.includes(productId)
            ? state.wishlistIds.filter((id) => id !== productId)
            : [...state.wishlistIds, productId],
        })),
      setCouponCode: (couponCode) =>
        set({ couponCode: couponCode.trim().toUpperCase() }),
      setPrepaidSelected: (prepaidSelected) => set({ prepaidSelected }),
      clearBag: () => set({ items: [], couponCode: "" }),
    }),
    {
      name: "threadaxe_bag_v1",
      partialize: (state) => ({
        items: state.items,
        wishlistIds: state.wishlistIds,
        couponCode: state.couponCode,
        prepaidSelected: state.prepaidSelected,
      }),
    }
  )
);
