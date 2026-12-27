"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { formatInrFromPaise } from "@threadaxe/ui";
import {
  MOCK_PRODUCTS,
  getProductBySlug,
  type GarmentSize,
} from "@/src/lib/catalog";
import { GarmentPreview } from "@/src/components/GarmentGraphic";
import { useProduct } from "@/src/hooks/use-catalog";
import { useBagStore } from "@/src/store/bag-store";

const SIZES: GarmentSize[] = ["S", "M", "L", "XL"];

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const { data: fetchedProduct } = useProduct(params.slug);
  const product = fetchedProduct ?? getProductBySlug(params.slug) ?? MOCK_PRODUCTS[0];
  const [view, setView] = useState<"front" | "back">("back");
  const [modelFit, setModelFit] = useState<"FEMALE" | "MALE">("FEMALE");
  const [selectedSize, setSelectedSize] = useState<GarmentSize>("M");
  const addItem = useBagStore((s) => s.addItem);

  const m = product.measurements[selectedSize];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 pb-24 sm:px-6 md:py-10">
      <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
        <Link href="/shop" className="hover:text-[#F3F0E9]">
          SHOP
        </Link>{" "}
        // {product.category} // {product.sku}
      </div>

      <div className="grid gap-8 md:grid-cols-12">
        {/* Left: Matte-Grey Gallery */}
        <div className="md:col-span-7">
          <div className="relative aspect-[4/5] w-full border border-[#27272A] bg-[#2A2A2A]">
            <span className="pointer-events-none absolute left-3 top-3 z-10 h-4 w-4 border-l border-t border-[#F3F0E9]" />
            <span className="pointer-events-none absolute right-3 top-3 z-10 h-4 w-4 border-r border-t border-[#F3F0E9]" />
            <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-4 w-4 border-b border-l border-[#F3F0E9]" />
            <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-4 w-4 border-b border-r border-[#F3F0E9]" />

            {/* Female / Male Fit Reference Tag */}
            <div className="absolute left-4 top-4 z-10 flex border border-[#3F3F46] bg-[#060708]">
              {(["FEMALE", "MALE"] as const).map((fit) => (
                <button
                  key={fit}
                  type="button"
                  onClick={() => setModelFit(fit)}
                  className={`px-2.5 py-1 font-mono text-[10px] uppercase ${
                    modelFit === fit
                      ? "bg-[#F3F0E9] text-[#060708] font-bold"
                      : "text-[#A1A1AA]"
                  }`}
                >
                  {fit} FIT
                </button>
              ))}
            </div>

            {view === "front" ? (
              <img
                src={product.imageUrl}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <GarmentPreview
                category={product.category === "DRESSES" || product.category === "KNITS" ? "TEES" : product.category}
                sigilId={product.sigilId}
                view={view}
                tone={product.garmentTone}
                chrome={product.stickerFinish === "CHROME FOIL"}
              />
            )}

            <div className="absolute bottom-4 left-4 z-10 bg-[#060708]/85 px-2.5 py-1 font-mono text-[10px] uppercase text-[#D4D4D8]">
              {modelFit === "FEMALE"
                ? "FEMALE REF: 5'6\" WEARING SIZE M (OVERSIZED)"
                : "MALE REF: 5'11\" WEARING SIZE L (BOXY DROP)"}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {(["front", "back"] as const).map((side) => (
              <button
                key={side}
                type="button"
                onClick={() => setView(side)}
                className={`border py-2 font-mono text-xs uppercase tracking-widest ${
                  view === side
                    ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708] font-bold"
                    : "border-[#27272A] text-[#A1A1AA]"
                }`}
              >
                {side === "front" ? "01 // FRONT VIEW" : "02 // BACK CYBERSIGIL"}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Specs & Size Selector */}
        <div className="md:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            {product.sku}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-3 flex items-baseline gap-3">
            <span className="font-mono text-2xl font-bold text-[#F3F0E9]">
              {formatInrFromPaise(product.pricePaise)}
            </span>
            <span className="font-mono text-sm text-[#71717A] line-through">
              {formatInrFromPaise(product.mrpPaise)}
            </span>
            {product.badge && (
              <span className="bg-[#F3F0E9] px-2 py-0.5 font-mono text-[10px] font-bold text-[#060708]">
                {product.badge}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8]">{product.description}</p>

          {/* Technical Spec Grid */}
          <div className="mt-6 border border-[#27272A] font-mono text-xs">
            <div className="grid grid-cols-2 border-b border-[#27272A] p-3">
              <span className="text-[#A1A1AA]">FABRIC</span>
              <span className="text-right">
                {product.gsm} GSM • {product.fabric}
              </span>
            </div>
            <div className="grid grid-cols-2 border-b border-[#27272A] p-3">
              <span className="text-[#A1A1AA]">PRINT</span>
              <span className="text-right">{product.stickerFinish} CYBERSIGIL</span>
            </div>
            <div className="grid grid-cols-2 p-3">
              <span className="text-[#A1A1AA]">SILHOUETTE</span>
              <span className="text-right">{product.fitTag}</span>
            </div>
          </div>

          {/* Size Selector + Live Measurements */}
          <div className="mt-6">
            <div className="flex items-center justify-between font-mono text-xs uppercase">
              <span>SELECT SIZE</span>
              <span className="text-[#A1A1AA]">
                CHEST: {m.chestInches}&quot; // LENGTH: {m.lengthInches}&quot; // SHOULDER:{" "}
                {m.shoulderInches}&quot;
              </span>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-2">
              {SIZES.map((sz) => {
                const avail = product.measurements[sz].inStock;
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={!avail}
                    onClick={() => setSelectedSize(sz)}
                    className={`border py-3 font-mono text-xs font-bold uppercase transition ${
                      !avail
                        ? "cursor-not-allowed border-[#27272A] text-[#52525B] line-through"
                        : selectedSize === sz
                        ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708]"
                        : "border-[#3F3F46] text-[#F3F0E9] hover:border-[#F3F0E9]"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              addItem({
                key: `${product.id}_${selectedSize}`,
                productId: product.id,
                slug: product.slug,
                title: product.title,
                sku: product.sku,
                size: selectedSize,
                unitPricePaise: product.pricePaise,
              })
            }
            className="mt-6 hidden w-full bg-[#F3F0E9] py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#060708] transition hover:bg-white md:block"
          >
            ADD TO BAG [ ] — {formatInrFromPaise(product.pricePaise)}
          </button>

          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            USE CODE: THREAD10 FOR 10% OFF • EXTRA 5% OFF ON PREPAID UPI
          </p>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[#27272A] bg-[#060708] p-3 md:hidden">
        <div className="border border-[#3F3F46] px-3 py-2.5 font-mono text-xs font-bold">
          SIZE: {selectedSize}
        </div>
        <button
          type="button"
          onClick={() =>
            addItem({
              key: `${product.id}_${selectedSize}`,
              productId: product.id,
              slug: product.slug,
              title: product.title,
              sku: product.sku,
              size: selectedSize,
              unitPricePaise: product.pricePaise,
            })
          }
          className="flex-1 bg-[#F3F0E9] py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#060708]"
        >
          ADD TO BAG — {formatInrFromPaise(product.pricePaise)}
        </button>
      </div>
    </div>
  );
}
