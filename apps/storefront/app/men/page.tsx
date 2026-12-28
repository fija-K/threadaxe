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

export default function MenPage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const [selectedWardrobe, setSelectedWardrobe] =
    useState<WardrobeCategoryKey | null>(null);

  const menWardrobeList = WARDROBE_CATEGORIES.filter((w) => w.gender === "MEN");

  const visibleProducts = products.filter(
    (p) =>
      p.genderTags.includes("MEN") &&
      (selectedWardrobe === null ||
        selectedWardrobe === "ALL" ||
        p.wardrobeCategory === selectedWardrobe)
  );

  return (
    <div className="pb-16">
      {/* Top Campaign with Offer */}
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-[1440px] items-center md:grid-cols-12">
          <div className="flex justify-center md:col-span-6">
            <img
              src="/images/posters/poster-4-male-tiger-hero.jpg"
              alt="Men Collection"
              className="max-h-[680px] w-auto object-contain"
            />
          </div>
          <div className="p-6 sm:p-12 md:col-span-6">
            <Link
              href="/offers?tag=BOGO"
              className="inline-block bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-black"
            >
              Buy 1 Get 1 Free &middot; Up to 60% Off
            </Link>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Men&apos;s Collection
            </h1>
            <p className="mt-3 text-sm text-zinc-300">
              Distressed ribbed knits, heavyweight tees, and oversized hoodies. Select a look below to shop.
            </p>
          </div>
        </div>
      </section>

      {/* Scrollable Men Wardrobe */}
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
          {menWardrobeList.map((item) => {
            const isSelected = selectedWardrobe === item.key;
            return (
              <button
                key={`men_${item.key}`}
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
                ? "All Men's Pieces"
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

      {/* Closing Campaign */}
      <section className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6">
        <Link
          href="/product/feverstar-skull-helmet-knit"
          className="group grid items-center overflow-hidden bg-black text-white md:grid-cols-12"
        >
          <div className="p-8 sm:p-12 md:col-span-6">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-400">
              360 GSM Ribbed Knit
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Skull Helmet Knit
            </h3>
            <span className="mt-6 inline-block bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-black">
              Shop now
            </span>
          </div>
          <div className="flex justify-center md:col-span-6">
            <img
              src="/images/posters/poster-6-male-skull-campaign.jpg"
              alt="Skull Helmet Knit"
              className="max-h-[620px] w-auto object-contain transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </Link>
      </section>
    </div>
  );
}
