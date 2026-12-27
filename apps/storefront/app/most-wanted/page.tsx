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
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
      <div className="border-b border-[#27272A] pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E86870]">
          THREADAXE // TOP RATED &amp; VERIFIED REVIEWS
        </p>
        <h1 className="mt-2 font-display text-4xl font-black uppercase sm:text-5xl">
          MOST WANTED
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
          OUR HIGHEST-RATED PIECES RANKED BY CUSTOMER STARS &amp; FIT REVIEWS
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {topRated.map((product) => (
          <div key={product.id} className="flex flex-col">
            <ProductCard product={product} />
            <div className="border border-t-0 border-[#27272A] bg-[#101010] p-3">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="flex items-center gap-1 font-bold text-[#F3F0E9]">
                  <Star className="h-3.5 w-3.5 fill-current text-[#E8BD68]" />
                  {product.rating.toFixed(1)} / 5.0
                </span>
                <span className="text-[#A1A1AA]">{product.reviewCount} REVIEWS</span>
              </div>
              <p className="mt-1.5 text-xs italic text-[#D4D4D8]">
                &ldquo;{product.topReview}&rdquo;
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
