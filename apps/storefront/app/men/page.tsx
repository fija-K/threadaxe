"use client";

import { useState } from "react";
import Link from "next/link";
import { MOCK_PRODUCTS, type WardrobeCategoryKey } from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";

const MEN_FILTERS: { key: WardrobeCategoryKey; label: string }[] = [
  { key: "ALL", label: "ALL MEN" },
  { key: "DISTRESSED_KNITS", label: "DISTRESSED KNITS" },
  { key: "SKULL_SIGIL", label: "SKULL & SIGIL" },
  { key: "CYBERSIGIL_HOODIES", label: "HOODIES & KNITS" },
];

export default function MenPage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const [filter, setFilter] = useState<WardrobeCategoryKey>("ALL");

  const menProducts = products.filter(
    (p) =>
      p.genderTags.includes("MEN") &&
      (filter === "ALL" || p.wardrobeCategory === filter)
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#27272A] pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            THREADAXE // 01
          </p>
          <h1 className="mt-2 font-display text-4xl font-black uppercase sm:text-5xl">
            MEN
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
            BOXY DISTRESSED KNITS, SKULL TEES &amp; CYBERSIGIL HOODIES
          </p>
        </div>
        <Link
          href="/women"
          className="border border-[#3F3F46] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] hover:border-[#F3F0E9]"
        >
          SWITCH TO WOMEN -&gt;
        </Link>
      </div>

      {/* Simple Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase">
        {MEN_FILTERS.map((f) => (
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
        {menProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
