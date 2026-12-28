"use client";

import Link from "next/link";
import { MOCK_PRODUCTS } from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";
import { useBagStore } from "@/src/store/bag-store";

export default function WishlistPage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const wishlistIds = useBagStore((s) => s.wishlistIds);

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6">
      <div className="pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--ta-ui-muted)]">
          Saved Items
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Wishlist ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-8 bg-[var(--ta-ui-surface)] p-12 text-center">
          <p className="text-sm font-medium">Your wishlist is empty</p>
          <p className="mt-2 text-xs text-[var(--ta-ui-muted)]">
            Tap the heart icon on any piece to save it here.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/men"
              className="bg-[var(--ta-ui-invert-bg)] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--ta-ui-invert-fg)]"
            >
              Shop Men
            </Link>
            <Link
              href="/women"
              className="border border-[var(--ta-ui-border)] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider"
            >
              Shop Women
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
