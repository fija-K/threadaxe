"use client";

import { useState } from "react";
import Link from "next/link";
import { formatInrFromPaise } from "@threadaxe/ui";
import {
  MOCK_PRODUCTS,
  MOCK_REELS,
  type GarmentSize,
} from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { GarmentPreview } from "@/src/components/GarmentGraphic";
import { ProductReelsTheater } from "@/src/components/ProductReelsTheater";
import { useProductReels, useProducts } from "@/src/hooks/use-catalog";
import { useBagStore } from "@/src/store/bag-store";

const SIZES: GarmentSize[] = ["S", "M", "L", "XL"];

export default function StorefrontHomePage() {
  const [gridCols, setGridCols] = useState<2 | 4>(4);
  const [mobileHeroView, setMobileHeroView] = useState<"front" | "back">("back");
  const [mobileSize, setMobileSize] = useState<GarmentSize>("M");
  const addItem = useBagStore((s) => s.addItem);

  const { data: products = MOCK_PRODUCTS } = useProducts();
  const { data: reels = MOCK_REELS } = useProductReels();
  const featuredProduct = products[1] ?? products[0]; // Box Hoodie - 02

  return (
    <div className="pb-20 md:pb-12">
      {/* ================= DESKTOP HERO (Variation C) ================= */}
      <section className="mx-auto hidden max-w-[1440px] border-b border-[#27272A] md:grid md:grid-cols-2">
        {/* Left Hero */}
        <div className="flex flex-col justify-between border-r border-[#27272A] p-8 lg:p-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              [DROP_01 // READY]
            </p>
            <h1 className="mt-4 font-display text-6xl font-black uppercase leading-[0.9] tracking-tighter text-[#F3F0E9] lg:text-8xl">
              THREADAXE
            </h1>
            <p className="mt-4 max-w-md font-mono text-xs uppercase tracking-[0.16em] text-[#D4D4D8]">
              SIMPLE TEES &amp; HOODIES. Y2K CYBERSIGIL PRINTS.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="border border-[#F3F0E9] bg-[#F3F0E9] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#060708] transition hover:bg-transparent hover:text-[#F3F0E9]"
              >
                EXPLORE DROP
              </Link>
              <Link
                href="/custom-studio"
                className="border border-[#3F3F46] px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#F3F0E9] transition hover:border-[#F3F0E9]"
              >
                CUSTOM STICKER STUDIO
              </Link>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
            <span>UNISEX DROP-SHOULDER</span>
            <span>//</span>
            <span>JEWAR MANUFACTURING UNIT</span>
          </div>
        </div>

        {/* Right Hero: Dual-Fit Showcase */}
        <div className="grid grid-cols-2 bg-[#141416]">
          <div className="relative border-r border-[#27272A]">
            <GarmentPreview
              category="HOODIES"
              sigilId="thorn-wings"
              view="back"
              tone="pitch"
            />
            <span className="absolute left-3 top-3 bg-[#060708]/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F3F0E9]">
              WOMEN FIT // SIZE M
            </span>
          </div>
          <div className="relative">
            <GarmentPreview
              category="TEES"
              sigilId="cyber-arachnid"
              view="front"
              tone="charcoal"
            />
            <span className="absolute left-3 top-3 bg-[#060708]/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F3F0E9]">
              MEN FIT // SIZE L
            </span>
          </div>
        </div>
      </section>

      {/* ================= MOBILE HERO CARD (Variation B) ================= */}
      <section className="border-b border-[#27272A] p-4 md:hidden">
        <div className="relative aspect-[4/5] w-full border border-[#27272A] bg-[#2A2A2A]">
          <span className="pointer-events-none absolute left-2 top-2 z-10 h-4 w-4 border-l border-t border-[#F3F0E9]" />
          <span className="pointer-events-none absolute right-2 top-2 z-10 h-4 w-4 border-r border-t border-[#F3F0E9]" />
          <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-4 w-4 border-b border-l border-[#F3F0E9]" />
          <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-4 w-4 border-b border-r border-[#F3F0E9]" />

          <span className="absolute left-3 top-3 z-10 bg-[#F3F0E9] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#060708]">
            {featuredProduct.badge}
          </span>

          <Link href={`/product/${featuredProduct.slug}`} className="block h-full w-full">
            <GarmentPreview
              category={featuredProduct.category}
              sigilId={featuredProduct.sigilId}
              view={mobileHeroView}
              tone={featuredProduct.garmentTone}
            />
          </Link>

          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 bg-[#060708]/80 px-3 py-1.5">
            <button
              type="button"
              onClick={() => setMobileHeroView("front")}
              className={`h-2 w-2 ${
                mobileHeroView === "front" ? "bg-[#F3F0E9]" : "bg-[#52525B]"
              }`}
              aria-label="Front view"
            />
            <button
              type="button"
              onClick={() => setMobileHeroView("back")}
              className={`h-2 w-2 ${
                mobileHeroView === "back" ? "bg-[#F3F0E9]" : "bg-[#52525B]"
              }`}
              aria-label="Back cybersigil view"
            />
          </div>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
              {featuredProduct.sku}
            </p>
            <h1 className="font-display text-xl font-bold uppercase">{featuredProduct.title}</h1>
          </div>
          <span className="font-mono text-sm font-bold">
            {formatInrFromPaise(featuredProduct.pricePaise)}
          </span>
        </div>
      </section>

      {/* ================= WHAT YOU GET // SPEC BREAKDOWN ================= */}
      <section className="mx-auto max-w-[1440px] border-b border-[#27272A]">
        <div className="border-b border-[#27272A] px-4 py-2.5 sm:px-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            WHAT YOU GET // SPEC BREAKDOWN
          </p>
        </div>
        <div className="grid grid-cols-2 divide-x divide-y divide-[#27272A] md:grid-cols-4 md:divide-y-0">
          {[
            "240-380 GSM HEAVY COTTON",
            "MATTE DTF CYBERSIGIL STICKERS",
            "UNISEX DROP-SHOULDER FIT",
            "SEND YOUR OWN CLOTHES",
          ].map((spec) => (
            <div
              key={spec}
              className="px-4 py-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3F0E9]"
            >
              {spec}
            </div>
          ))}
        </div>
      </section>

      {/* ================= COD-STYLE TACTICAL PRODUCT REELS ================= */}
      <ProductReelsTheater />

      {/* ================= 9:16 SHOPPABLE REELS STRIP (Variation B) ================= */}
      <section className="mx-auto max-w-[1440px] border-b border-[#27272A] px-4 py-6 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            9:16 REELS // IN MOTION
          </p>
          <Link
            href="/reels"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F0E9] underline"
          >
            OPEN REELS HUB
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2">
          {reels.map((reel) => {
            const product = products.find((p) => p.slug === reel.productSlug) ?? products[0];
            return (
              <Link
                key={reel.id}
                href={`/product/${reel.productSlug}`}
                className="relative flex w-40 shrink-0 flex-col justify-between border border-[#27272A] bg-[#141416] p-3 transition hover:border-[#F3F0E9] sm:w-48"
                style={{ aspectRatio: "9 / 14" }}
              >
                <div className="flex items-center justify-between font-mono text-[9px] uppercase text-[#A1A1AA]">
                  <span>{reel.code}</span>
                  <span>{reel.duration}</span>
                </div>

                <div className="my-2 flex-1 overflow-hidden border border-[#27272A]">
                  <GarmentPreview
                    category={product.category}
                    sigilId={product.sigilId}
                    view="back"
                    tone={product.garmentTone}
                  />
                </div>

                <div>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-[#A1A1AA]">
                    {reel.modelLabel}
                  </p>
                  <span className="mt-1.5 inline-block bg-[#F3F0E9] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#060708]">
                    TAP TO SHOP -&gt;
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= CATALOGUE // FIT ANNOTATED ================= */}
      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F3F0E9]">
            CATALOGUE // FIT ANNOTATED
          </h2>

          <div className="flex items-center gap-2 font-mono text-[11px] uppercase">
            <span className="text-[#A1A1AA]">VIEW:</span>
            <button
              type="button"
              onClick={() => setGridCols(2)}
              className={`border px-2.5 py-1 ${
                gridCols === 2
                  ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708]"
                  : "border-[#27272A] text-[#A1A1AA]"
              }`}
            >
              2-COL
            </button>
            <button
              type="button"
              onClick={() => setGridCols(4)}
              className={`hidden border px-2.5 py-1 md:inline-block ${
                gridCols === 4
                  ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708]"
                  : "border-[#27272A] text-[#A1A1AA]"
              }`}
            >
              4-COL
            </button>
          </div>
        </div>

        <div
          className={`grid gap-4 ${
            gridCols === 2 ? "grid-cols-2" : "grid-cols-2 md:grid-cols-4"
          }`}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ================= MOBILE STICKY SIZE + ADD TO BAG DOCK ================= */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[#27272A] bg-[#060708] p-3 md:hidden">
        <div className="flex gap-1">
          {SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setMobileSize(sz)}
              className={`h-10 w-9 border font-mono text-xs font-bold ${
                mobileSize === sz
                  ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708]"
                  : "border-[#3F3F46] text-[#F3F0E9]"
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            addItem({
              key: `${featuredProduct.id}_${mobileSize}`,
              productId: featuredProduct.id,
              slug: featuredProduct.slug,
              title: featuredProduct.title,
              sku: featuredProduct.sku,
              size: mobileSize,
              unitPricePaise: featuredProduct.pricePaise,
            })
          }
          className="h-10 flex-1 bg-[#F3F0E9] font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#060708]"
        >
          ADD TO BAG — {formatInrFromPaise(featuredProduct.pricePaise)}
        </button>
      </div>
    </div>
  );
}
