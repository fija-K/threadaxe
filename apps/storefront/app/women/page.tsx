"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MOCK_PRODUCTS,
  WARDROBE_CATEGORIES,
  type WardrobeCategoryKey,
} from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";

export default function WomenPage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const [selectedWardrobe, setSelectedWardrobe] =
    useState<WardrobeCategoryKey | null>(null);

  const womenWardrobeList = WARDROBE_CATEGORIES.filter((w) => w.gender === "WOMEN");

  const visibleProducts = products.filter(
    (p) =>
      p.genderTags.includes("WOMEN") &&
      (selectedWardrobe === null ||
        selectedWardrobe === "ALL" ||
        p.wardrobeCategory === selectedWardrobe)
  );

  return (
    <div className="pb-16">
      {/* Top Campaign with Offer (Snow Hoodie) */}
      <section className="relative min-h-[380px] w-full overflow-hidden bg-black sm:aspect-video sm:max-h-[760px]">
        <img
          src="/images/posters/poster-1-snow-hero.jpg"
          alt="Women Collection"
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20" />

        <div className="absolute inset-x-0 bottom-10 mx-auto max-w-[1440px] px-4 sm:px-6">
          <Link
            href="/offers?tag=60OFF"
            className="inline-block bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-black"
          >
            Up to 60% Off &middot; Buy 1 Get 1
          </Link>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Women&apos;s Collection
          </h1>
          <p className="mt-2 text-sm text-zinc-200">
            Winter oversized hoodies, sheer mesh dresses, and baby tees.
          </p>
        </div>
      </section>

      {/* Scrollable Women Wardrobe */}
      <section className="bg-black text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.16em]">
            Most Wanted Wardrobe
          </span>
          <button
            type="button"
            onClick={() => setSelectedWardrobe("ALL")}
            className="text-xs uppercase tracking-wider text-zinc-300 underline hover:text-white"
          >
            View all
          </button>
        </div>

        <div className="mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-4 pb-10 pt-2 sm:px-6">
          {womenWardrobeList.map((item) => {
            const isSelected = selectedWardrobe === item.key;
            return (
              <button
                key={`women_${item.key}`}
                type="button"
                onClick={() =>
                  setSelectedWardrobe((prev) => (prev === item.key ? "ALL" : item.key))
                }
                className={`group flex w-48 shrink-0 flex-col items-center p-2 text-center transition sm:w-56 ${
                  isSelected ? "bg-[#141416] ring-1 ring-white/40" : "hover:opacity-90"
                }`}
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-black">
                  <img
                    src={item.cutoutImage}
                    alt={item.label}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 font-display text-sm font-semibold uppercase tracking-wide text-white">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Simple Cards Revealed on Click */}
      {selectedWardrobe !== null && (
        <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold">
              {selectedWardrobe === "ALL"
                ? "All Women's Pieces"
                : selectedWardrobe.replace("_", " ")}
            </h2>
            <button
              type="button"
              onClick={() => setSelectedWardrobe(null)}
              className="text-xs text-[var(--ta-ui-muted)] underline"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Closing Campaign (Hot-Pink Skeleton Dress) */}
      <section className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6">
        <Link
          href="/product/xray-skeleton-mesh-dress"
          className="group relative block min-h-[340px] w-full overflow-hidden bg-black sm:aspect-video sm:max-h-[720px]"
        >
          <img
            src="/images/posters/poster-7-pink-skeleton-dress.jpg"
            alt="X-Ray Skeleton Dress"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-200">
                Night Flash Edition
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
                X-Ray Skeleton Dress
              </h3>
            </div>
            <span className="bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-black">
              Shop dress
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}
