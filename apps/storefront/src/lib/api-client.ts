import type { ApiSuccess, Paginated } from "@threadaxe/shared";
import {
  MOCK_PRODUCTS,
  MOCK_REELS,
  STOREFRONT_MOCK_MODE,
  type ShoppableReel,
  type StorefrontProduct,
} from "@/src/lib/catalog";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001/api/v1";

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status} on ${path}`);
  }
  const json = (await res.json()) as ApiSuccess<T>;
  return json.data;
}

export async function fetchProducts(): Promise<StorefrontProduct[]> {
  if (STOREFRONT_MOCK_MODE) {
    return MOCK_PRODUCTS;
  }
  const data = await apiFetch<Paginated<StorefrontProduct>>("/catalog/products");
  return data.items;
}

export async function fetchProductBySlug(
  slug: string
): Promise<StorefrontProduct | undefined> {
  if (STOREFRONT_MOCK_MODE) {
    return MOCK_PRODUCTS.find((p) => p.slug === slug);
  }
  return apiFetch<StorefrontProduct>(`/catalog/products/${encodeURIComponent(slug)}`);
}

export async function fetchProductReels(): Promise<ShoppableReel[]> {
  if (STOREFRONT_MOCK_MODE) {
    return MOCK_REELS;
  }
  const data = await apiFetch<Paginated<ShoppableReel>>("/cms/reels");
  return data.items;
}
