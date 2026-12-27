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
      {/* ================= 1. TOP CAMPAIGN WITH OFFER (SNOW HOODIE) ================= */}
      <section className="relative min-h-[380px] w-full overflow-hidden border-b border-[#27272A] bg-black sm:aspect-video sm:max-h-[780px]">
        <img
          src="/images/posters/poster-1-snow-hero.jpg"
          alt="Women Collection Offer"
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/25" />

        <div className="absolute inset-x-0 bottom-10 mx-auto max-w-[1440px] px-4 sm:px-6">
          <Link
            href="/offers?tag=60OFF"
            className="inline-block bg-[#F3F0E9] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#060708]"
          >
            #60OFF // UP TO 60% OFF • #BOGO
          </Link>
          <h1 className="mt-3 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-6xl">
            WOMEN // WINTER CYBERSIGIL
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-[#D4D4D8]">
            EXTRA 10% OFF CODE: THREAD10 • CLICK ANY WARDROBE PIECE BELOW
          </p>
        </div>
      </section>

      {/* ================= 2. SCROLLABLE WOMEN WARDROBE ================= */}
      <section className="border-b border-[#27272A] bg-black text-white">
        <div className="flex items-center justify-between border-b border-[#27272A] px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.24em] sm:px-6">
          <span>MOST WANTED // CLICK WARDROBE TO SHOP</span>
          <button
            type="button"
            onClick={() => setSelectedWardrobe("ALL")}
            className="text-[10px] underline"
          >
            VIEW ALL WOMEN
          </button>
        </div>

        <div className="mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-4 py-8 sm:px-6">
          {womenWardrobeList.map((item) => {
            const isSelected = selectedWardrobe === item.key;
            return (
              <button
                key={`women_${item.key}`}
                type="button"
                onClick={() =>
                  setSelectedWardrobe((prev) =>
                    prev === item.key ? "ALL" : item.key
                  )
                }
                className={`group flex w-48 shrink-0 flex-col items-center border p-2 text-center transition sm:w-56 ${
                  isSelected
                    ? "border-white bg-[#141416]"
                    : "border-transparent hover:border-[#3F3F46]"
                }`}
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-black">
                  <img
                    src={item.cutoutImage}
                    alt={item.label}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 font-display text-sm font-bold uppercase tracking-wider text-white">
                  {item.label}
                </span>
                <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= 3. SIMPLE CARDS WHEN CLICKED ================= */}
      {selectedWardrobe !== null && (
        <section className="mx-auto max-w-[1440px] border-b border-[#27272A] px-4 py-10 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F3F0E9]">
              WOMEN //{" "}
              {selectedWardrobe === "ALL"
                ? "ALL PIECES"
                : selectedWardrobe.replace("_", " ")}{" "}
              [{visibleProducts.length}]
            </h2>
            <button
              type="button"
              onClick={() => setSelectedWardrobe(null)}
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA] underline"
            >
              HIDE CARDS
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* ================= 4. SECOND CLOSING CAMPAIGN (PINK SKELETON DRESS) ================= */}
      <section className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6">
        <Link
          href="/product/xray-skeleton-mesh-dress"
          className="group relative block min-h-[340px] w-full overflow-hidden border border-[#27272A] bg-black sm:aspect-video sm:max-h-[720px]"
        >
          <img
            src="/images/posters/poster-7-pink-skeleton-dress.jpg"
            alt="X-Ray Skeleton Mesh Dress"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F3F0E9]">
                NIGHT FLASH // SHEER MESH
              </p>
              <h3 className="mt-1 font-display text-3xl font-black uppercase text-white sm:text-4xl">
                X-RAY SKELETON DRESS
              </h3>
            </div>
            <span className="bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-black">
              SHOP DRESS -&gt;
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}
