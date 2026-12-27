"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CustomerReel = {
  id: string;
  customerName: string;
  handle: string;
  productTitle: string;
  productSlug: string;
  priceInr: number;
  caption: string;
  mediaUrl: string;
  status: "APPROVED" | "PENDING" | "REJECTED";
  createdAt: string;
};

export type MemberUser = {
  name: string;
  email: string;
};

const INITIAL_CUSTOMER_REELS: CustomerReel[] = [
  {
    id: "creel_01",
    customerName: "Aarav K.",
    handle: "@aarav.fits",
    productTitle: "Chrome Tiger Distressed Knit",
    productSlug: "chrome-fang-tiger-distressed-knit",
    priceInr: 1499,
    caption: "Frayed hem hits right at the waist. Wearing L.",
    mediaUrl: "/images/posters/poster-4-male-tiger-hero.jpg",
    status: "APPROVED",
    createdAt: "2026-12-27",
  },
  {
    id: "creel_02",
    customerName: "Zoya M.",
    handle: "@zoya.nocturne",
    productTitle: "X-Ray Skeleton Mesh Dress",
    productSlug: "xray-skeleton-mesh-dress",
    priceInr: 1199,
    caption: "Fit check in the sheer ribcage dress + leather.",
    mediaUrl: "/images/posters/poster-7-pink-skeleton-dress.jpg",
    status: "APPROVED",
    createdAt: "2026-12-27",
  },
  {
    id: "creel_03",
    customerName: "Kabir R.",
    handle: "@kabir_street",
    productTitle: "Bone Waffle Chrome Cross",
    productSlug: "bone-waffle-chrome-cross-knit",
    priceInr: 1399,
    caption: "340 GSM waffle texture is super heavy.",
    mediaUrl: "/images/posters/poster-5-wardrobe-guy.jpg",
    status: "APPROVED",
    createdAt: "2026-12-27",
  },
  {
    id: "creel_04",
    customerName: "Mira S.",
    handle: "@mira.y2k",
    productTitle: "Studded Skull V-Neck Tee",
    productSlug: "studded-skull-vneck-tee",
    priceInr: 899,
    caption: "The metal clasp neckline detail is insane.",
    mediaUrl: "/images/posters/poster-8-pink-studded-skull-tee.jpg",
    status: "APPROVED",
    createdAt: "2026-12-27",
  },
];

type CommunityState = {
  user: MemberUser | null;
  customerReels: CustomerReel[];
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  submitCustomerReel: (
    reel: Omit<CustomerReel, "id" | "status" | "createdAt">
  ) => void;
  setReelStatus: (id: string, status: "APPROVED" | "REJECTED") => void;
};

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set) => ({
      user: null,
      customerReels: INITIAL_CUSTOMER_REELS,
      signIn: (name, email) => set({ user: { name, email } }),
      signOut: () => set({ user: null }),
      submitCustomerReel: (incoming) =>
        set((state) => ({
          customerReels: [
            {
              ...incoming,
              id: `creel_${Date.now()}`,
              status: "PENDING",
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...state.customerReels,
          ],
        })),
      setReelStatus: (id, status) =>
        set((state) => ({
          customerReels: state.customerReels.map((r) =>
            r.id === id ? { ...r, status } : r
          ),
        })),
    }),
    {
      name: "threadaxe_community_v1",
    }
  )
);
