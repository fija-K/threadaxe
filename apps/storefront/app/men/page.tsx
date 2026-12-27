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
      {/* ================= 1. TOP CAMPAIGN WITH OFFER (UNCROPPED 3:4 SPLIT) ================= */}
      <section className="border-b border-[#27272A] bg-black">
        <div className="mx-auto grid max-w-[1440px] items-center md:grid-cols-12">
          <div className="flex justify-center bg-black md:col-span-6">
            <img
              src="/images/posters/poster-4-male-tiger-hero.jpg"
              alt="Men Collection Offer"
              className="max-h-[700px] w-auto object-contain"
            />
          </div>
          <div className="p-6 sm:p-10 md:col-span-6">
            <Link
              href="/offers?tag=BOGO"
              className="inline-block bg-[#F3F0E9] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#060708]"
            >
              #BOGO // BUY 1 GET 1 FREE
            </Link>
            <h1 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-6xl">
              MEN // DARK KNITS &amp; DROP TEES
            </h1>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[#D4D4D8]">
              UP TO 60% OFF • USE CODE: THREAD10 • SELECT A WARDROBE PIECE BELOW
            </p>
          </div>
        </div>
      </section>

      {/* ================= 2. SCROLLABLE MEN WARDROBE ================= */}
      <section className="border-b border-[#27272A] bg-black text-white">
        <div className="flex items-center justify-between border-b border-[#27272A] px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.24em] sm:px-6">
          <span>MOST WANTED // CLICK WARDROBE TO SHOP</span>
          <button
            type="button"
            onClick={() => setSelectedWardrobe("ALL")}
            className="text-[10px] underline"
          >
            VIEW ALL MEN
          </button>
        </div>

        <div className="mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-4 py-8 sm:px-6">
          {menWardrobeList.map((item) => {
            const isSelected = selectedWardrobe === item.key;
            return (
              <button
                key={`men_${item.key}`}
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
              MEN //{" "}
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

      {/* ================= 4. SECOND CLOSING CAMPAIGN (UNCROPPED) ================= */}
      <section className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6">
        <Link
          href="/product/feverstar-skull-helmet-knit"
          className="group grid items-center overflow-hidden border border-[#27272A] bg-black md:grid-cols-12"
        >
          <div className="p-6 sm:p-10 md:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E86870]">
              360 GSM RIBBED // RAW FRAYED HEM
            </p>
            <h3 className="mt-2 font-display text-3xl font-black uppercase text-white sm:text-5xl">
              SKULL HELMET KNIT
            </h3>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
              ELIGIBLE FOR #BOGO &amp; #THREAD10
            </p>
            <span className="mt-6 inline-block bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-black">
              SHOP NOW -&gt;
            </span>
          </div>
          <div className="flex justify-center bg-black md:col-span-6">
            <img
              src="/images/posters/poster-6-male-skull-campaign.jpg"
              alt="Skull Helmet Knit Campaign"
              className="max-h-[640px] w-auto object-contain transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </Link>
      </section>
    </div>
  );
}
