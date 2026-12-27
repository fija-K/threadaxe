"use client";

import { useState } from "react";
import {
  MOCK_PRODUCTS,
  type GarmentCategory,
  type GenderFit,
} from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";

export default function ShopPage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const [genderFilter, setGenderFilter] = useState<"ALL" | GenderFit>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | GarmentCategory>("ALL");
  const [gridCols, setGridCols] = useState<2 | 4>(4);

  const filtered = products.filter((p) => {
    const matchGender = genderFilter === "ALL" || p.genderTags.includes(genderFilter);
    const matchCat = categoryFilter === "ALL" || p.category === categoryFilter;
    return matchGender && matchCat;
  });

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
      <div className="border-b border-[#27272A] pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          THREADAXE // CATALOGUE
        </p>
        <h1 className="mt-2 font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">
          SIMPLE TEES &amp; HOODIES
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
          UNISEX DROP-SHOULDER SILHOUETTES • Y2K CYBERSIGIL MATTE DTF PRINTS
        </p>
      </div>

      {/* Bundle Incentive Strip */}
      <div className="mt-4 grid grid-cols-3 border border-[#27272A] bg-[#101010] text-center font-mono text-[10px] uppercase tracking-[0.14em] sm:text-xs">
        <div className="border-r border-[#27272A] py-2.5">01 PIECE // STANDARD</div>
        <div className="border-r border-[#27272A] py-2.5 text-[#70C99C]">02 PIECES // 10% OFF</div>
        <div className="py-2.5 text-[#70C99C]">03+ PIECES // 15% OFF</div>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#27272A] pb-4">
        <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase">
          {(["ALL", "UNISEX", "WOMEN", "MEN"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenderFilter(g)}
              className={`border px-3 py-1.5 ${
                genderFilter === g
                  ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708]"
                  : "border-[#27272A] text-[#D4D4D8] hover:border-[#F3F0E9]"
              }`}
            >
              {g === "ALL" ? "ALL // UNISEX" : g}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
          {(["ALL", "KNITS", "TEES", "HOODIES", "DRESSES"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoryFilter(c)}
              className={`border px-3 py-1.5 ${
                categoryFilter === c
                  ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708]"
                  : "border-[#27272A] text-[#A1A1AA] hover:border-[#F3F0E9]"
              }`}
            >
              {c === "ALL" ? "ALL GARMENTS" : c}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setGridCols((v) => (v === 4 ? 2 : 4))}
            className="hidden border border-[#27272A] px-3 py-1.5 text-[#A1A1AA] hover:border-[#F3F0E9] md:inline-block"
          >
            GRID: {gridCols}-COL
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div
        className={`mt-6 grid gap-4 ${
          gridCols === 2 ? "grid-cols-2" : "grid-cols-2 md:grid-cols-4"
        }`}
      >
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
