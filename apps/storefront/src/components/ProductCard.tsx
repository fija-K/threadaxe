"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Star } from "lucide-react";
import { formatInrFromPaise } from "@threadaxe/ui";
import type { StorefrontProduct } from "@/src/lib/catalog";
import { useBagStore } from "@/src/store/bag-store";

type Props = {
  product: StorefrontProduct;
};

export function ProductCard({ product }: Props) {
  const { wishlistIds, toggleWishlist } = useBagStore();
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--ta-ui-card-pad)]">
        {/* Clean Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80"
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

      {/* Only Name, Price, and Review Stars */}
      <div className="pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="font-display text-sm font-medium tracking-tight text-[var(--ta-ui-fg)] hover:underline"
          >
            {product.title}
          </Link>
          <span className="shrink-0 text-sm font-medium text-[var(--ta-ui-fg)]">
            {formatInrFromPaise(product.pricePaise)}
          </span>
        </div>

        <div className="mt-1 flex items-center gap-1 text-xs text-[var(--ta-ui-muted)]">
          <Star className="h-3.5 w-3.5 fill-[#E8BD68] text-[#E8BD68]" />
          <span>{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount})</span>
        </div>
      </div>
    </article>
  );
}
