"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { formatInrFromPaise } from "@threadaxe/ui";
import type { StorefrontProduct } from "@/src/lib/catalog";
import { useBagStore } from "@/src/store/bag-store";

type Props = {
  product: StorefrontProduct;
};

export function ProductCard({ product }: Props) {
  const { addItem, wishlistIds, toggleWishlist } = useBagStore();
  const [justAdded, setJustAdded] = useState(false);
  const m = product.measurements.M;
  const isWishlisted = wishlistIds.includes(product.id);

  function handleQuickAdd() {
    addItem({
      key: `${product.id}_M`,
      productId: product.id,
      slug: product.slug,
      title: product.title,
      sku: product.sku,
      size: "M",
      unitPricePaise: product.pricePaise,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <article className="group flex flex-col border border-[#27272A] bg-[#060708]">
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

        {/* Wishlist Heart Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center border border-[#3F3F46] bg-[#060708]/80 text-[#F3F0E9] transition hover:border-[#F3F0E9]"
          aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? "fill-[#E86870] text-[#E86870]" : ""}`} />
        </button>

        <Link href={`/product/${product.slug}`} className="relative block h-full w-full">
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
        </Link>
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
            {product.gsm} GSM • ★ {product.rating.toFixed(1)} ({product.reviewCount})
          </p>
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          className={`mt-3 w-full border py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition ${
            justAdded
              ? "border-[#70C99C] bg-[#70C99C] font-bold text-[#060708]"
              : "border-[#3F3F46] bg-[#060708] text-[#F3F0E9] hover:border-[#F3F0E9] hover:bg-[#F3F0E9] hover:text-[#060708]"
          }`}
        >
          {justAdded ? "ADDED TO BAG ✓" : "QUICK ADD [M]"}
        </button>
      </div>
    </article>
  );
}
