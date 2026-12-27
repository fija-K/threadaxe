"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchProductBySlug,
  fetchProductReels,
  fetchProducts,
} from "@/src/lib/api-client";

export function useProducts() {
  return useQuery({
    queryKey: ["catalog", "products"],
    queryFn: fetchProducts,
    staleTime: 60_000,
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["catalog", "product", slug],
    queryFn: () => fetchProductBySlug(slug),
    enabled: Boolean(slug),
    staleTime: 60_000,
  });
}

export function useProductReels() {
  return useQuery({
    queryKey: ["cms", "reels"],
    queryFn: fetchProductReels,
    staleTime: 60_000,
  });
}
