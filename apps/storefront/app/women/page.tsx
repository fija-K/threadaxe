"use client";

import { useState } from "react";
import Link from "next/link";
import { MOCK_PRODUCTS, type WardrobeCategoryKey } from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";

const WOMEN_FILTERS: { key: WardrobeCategoryKey; label: string }[] = [
  { key: "ALL", label: "ALL WOMEN" },
  { key: "MINI_DRESSES", label: "MINI DRESSES" },
  { key: "STUDDED_TEES", label: "STUDDED V-NECKS" },
  { key: "BABY_TEES", label: "BABY TEES" },
  { key: "CYBERSIGIL_HOODIES", label: "OVERSIZED HOODIES" },
];

export default function WomenPage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const [filter, setFilter] = useState<WardrobeCategoryKey>("ALL");

  const womenProducts = products.filter(
    (p) =>
      p.genderTags.includes("WOMEN") &&
      (filter === "ALL" || p.wardrobeCategory === filter)
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#27272A] pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            THREADAXE // 02
          </p>
          <h1 className="mt-2 font-display text-4xl font-black uppercase sm:text-5xl">
            WOMEN
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
            SHEER MESH DRESSES, STUDDED GRUNGE TEES, BABY TEES &amp; HOODIES
          </p>
        </div>
        <Link
          href="/men"
          className="border border-[#3F3F46] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] hover:border-[#F3F0E9]"
        >
          SWITCH TO MEN -&gt;
        </Link>
      </div>

      {/* Simple Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase">
        {WOMEN_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`border px-3.5 py-2 transition ${
              filter === f.key
                ? "border-[#F3F0E9] bg-[#F3F0E9] font-bold text-[#060708]"
                : "border-[#27272A] text-[#D4D4D8] hover:border-[#F3F0E9]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Simple Product Cards */}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {womenProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
