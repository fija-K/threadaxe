"use client";

import { useState } from "react";
import Link from "next/link";
import { formatInrFromPaise } from "@threadaxe/ui";
import type { StorefrontProduct } from "@/src/lib/catalog";
import { GarmentPreview } from "@/src/components/GarmentGraphic";
import { useBagStore } from "@/src/store/bag-store";

type Props = {
  product: StorefrontProduct;
};

export function ProductCard({ product }: Props) {
  const [view, setView] = useState<"front" | "back">("back");
  const addItem = useBagStore((s) => s.addItem);
  const m = product.measurements.M;

  return (
    <article className="group flex flex-col border border-[#27272A] bg-[#060708]">
      {/* Matte-grey card pad with L-shaped [ ] crop brackets */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#27272A] bg-[#2A2A2A]">
        {/* L-shaped corner brackets */}
        <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l border-t border-[#F3F0E9]" />
        <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r border-t border-[#F3F0E9]" />
        <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l border-[#F3F0E9]" />
        <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b border-r border-[#F3F0E9]" />

        {product.badge && (
          <span className="absolute left-3 top-3 z-10 bg-[#F3F0E9] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#060708]">
            {product.badge}
          </span>
        )}

        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <GarmentPreview
            category={product.category}
            sigilId={product.sigilId}
            view={view}
            tone={product.garmentTone}
            chrome={product.stickerFinish === "CHROME FOIL"}
          />
        </Link>

        {/* Front / Back Swipe Dots */}
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 bg-[#060708]/80 px-2.5 py-1">
          <button
            type="button"
            onClick={() => setView("front")}
            className={`h-1.5 w-1.5 transition ${
              view === "front" ? "bg-[#F3F0E9]" : "bg-[#52525B]"
            }`}
            aria-label={`Show front view of ${product.title}`}
          />
          <button
            type="button"
            onClick={() => setView("back")}
            className={`h-1.5 w-1.5 transition ${
              view === "back" ? "bg-[#F3F0E9]" : "bg-[#52525B]"
            }`}
            aria-label={`Show back cybersigil view of ${product.title}`}
          />
        </div>
      </div>

      {/* Telemetry & Title */}
      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
            CHEST: {m.chestInches}&quot; // LENGTH: {m.lengthInches}&quot;
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="font-display text-sm font-bold uppercase tracking-wide text-[#F3F0E9] hover:underline"
            >
              {product.title}
            </Link>
            <span className="font-mono text-xs font-semibold text-[#F3F0E9]">
              {formatInrFromPaise(product.pricePaise)}
            </span>
          </div>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            {product.gsm} GSM • {product.stickerFinish}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            addItem({
              key: `${product.id}_M`,
              productId: product.id,
              slug: product.slug,
              title: product.title,
              sku: product.sku,
              size: "M",
              unitPricePaise: product.pricePaise,
            })
          }
          className="mt-3 w-full border border-[#3F3F46] bg-[#060708] py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F0E9] transition hover:border-[#F3F0E9] hover:bg-[#F3F0E9] hover:text-[#060708]"
        >
          QUICK ADD [M]
        </button>
      </div>
    </article>
  );
}
