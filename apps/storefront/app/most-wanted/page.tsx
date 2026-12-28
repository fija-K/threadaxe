"use client";

import { Star } from "lucide-react";
import { MOCK_PRODUCTS } from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";

export default function MostWantedPage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();

  const topRated = [...products].sort(
    (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6">
      <div className="pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--ta-ui-muted)]">
          Top Rated &amp; Verified Reviews
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Most Wanted
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {topRated.map((product) => (
          <div key={product.id} className="flex flex-col">
            <ProductCard product={product} />
            <div className="mt-3 bg-[var(--ta-ui-surface)] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 font-semibold">
                  <Star className="h-3.5 w-3.5 fill-[#E8BD68] text-[#E8BD68]" />
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-[var(--ta-ui-muted)]">
                  {product.reviewCount} reviews
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[var(--ta-ui-muted)]">
                &ldquo;{product.topReview}&rdquo;
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
