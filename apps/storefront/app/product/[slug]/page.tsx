"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";
import { formatInrFromPaise } from "@threadaxe/ui";
import {
  MOCK_PRODUCTS,
  getProductBySlug,
  type GarmentSize,
} from "@/src/lib/catalog";
import { useProduct, useProducts } from "@/src/hooks/use-catalog";
import { useBagStore } from "@/src/store/bag-store";
import { ProductCard } from "@/src/components/ProductCard";

const SIZES: GarmentSize[] = ["S", "M", "L", "XL"];

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const { data: fetchedProduct } = useProduct(params.slug);
  const { data: allProducts = MOCK_PRODUCTS } = useProducts();
  const product = fetchedProduct ?? getProductBySlug(params.slug) ?? MOCK_PRODUCTS[0];

  const relatedOutfits = allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.genderTags.some((g) => product.genderTags.includes(g)) ? 1 : 0;
      const bMatch = b.genderTags.some((g) => product.genderTags.includes(g)) ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 4);

  const gallery = product.gallery?.length ? product.gallery : [product.imageUrl];
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>("M");
  const [justAdded, setJustAdded] = useState(false);
  const { addItem, wishlistIds, toggleWishlist } = useBagStore();
  const isWishlisted = wishlistIds.includes(product.id);

  const m = product.measurements[selectedSize];
  const currentImg = gallery[activeImgIdx] ?? gallery[0];

  function handleAdd() {
    addItem({
      key: `${product.id}_${selectedSize}`,
      productId: product.id,
      slug: product.slug,
      title: product.title,
      sku: product.sku,
      size: selectedSize,
      unitPricePaise: product.pricePaise,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 pb-24 sm:px-6 md:py-12">
      <div className="mb-6 flex items-center gap-2 text-xs text-[var(--ta-ui-muted)]">
        <Link href={product.genderTags.includes("WOMEN") ? "/women" : "/men"} className="hover:text-[var(--ta-ui-fg)]">
          {product.genderTags.includes("WOMEN") ? "Women" : "Men"}
        </Link>
        <span>/</span>
        <span>{product.title}</span>
      </div>

      <div className="grid gap-10 md:grid-cols-12">
        {/* Left: Clean Multi-Photo Gallery */}
        <div className="md:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--ta-ui-card-pad)]">
            <img
              src={currentImg}
              alt={`${product.title} view ${activeImgIdx + 1}`}
              className="h-full w-full object-contain"
            />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImgIdx((i) => (i - 1 + gallery.length) % gallery.length)
                  }
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/65 p-2.5 text-white backdrop-blur-sm hover:bg-black"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImgIdx((i) => (i + 1) % gallery.length)}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/65 p-2.5 text-white backdrop-blur-sm hover:bg-black"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          <div className="mt-3 grid grid-cols-4 gap-3">
            {gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}_${idx}`}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                className={`aspect-[4/5] overflow-hidden bg-[var(--ta-ui-card-pad)] transition ${
                  activeImgIdx === idx ? "ring-2 ring-[var(--ta-ui-fg)]" : "opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${product.title} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Clean Product Details */}
        <div className="md:col-span-5">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-2 flex items-center gap-2 text-xs text-[var(--ta-ui-muted)]">
            <Star className="h-3.5 w-3.5 fill-[#E8BD68] text-[#E8BD68]" />
            <span className="font-medium text-[var(--ta-ui-fg)]">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount} reviews)</span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-bold">{formatInrFromPaise(product.pricePaise)}</span>
            <span className="text-sm text-[var(--ta-ui-muted)] line-through">
              {formatInrFromPaise(product.mrpPaise)}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--ta-ui-muted)]">
            {product.description}
          </p>

          <div className="mt-6 space-y-2.5 bg-[var(--ta-ui-surface)] p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--ta-ui-muted)]">Fabric</span>
              <span className="font-medium">{product.gsm} GSM &middot; {product.fabric}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--ta-ui-muted)]">Fit</span>
              <span className="font-medium">{product.fitTag}</span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">Select size</span>
              <span className="text-[var(--ta-ui-muted)]">
                Chest {m.chestInches}&quot; &middot; Length {m.lengthInches}&quot;
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {SIZES.map((sz) => {
                const avail = product.measurements[sz].inStock;
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={!avail}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 text-xs font-semibold transition ${
                      !avail
                        ? "cursor-not-allowed bg-[var(--ta-ui-surface)] text-[var(--ta-ui-muted)] line-through opacity-50"
                        : selectedSize === sz
                        ? "bg-[var(--ta-ui-invert-bg)] text-[var(--ta-ui-invert-fg)]"
                        : "bg-[var(--ta-ui-surface)] text-[var(--ta-ui-fg)] hover:opacity-80"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 hidden gap-3 md:flex">
            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 py-4 text-xs font-semibold uppercase tracking-wider transition ${
                justAdded
                  ? "bg-[#70C99C] text-black"
                  : "bg-[var(--ta-ui-invert-bg)] text-[var(--ta-ui-invert-fg)] hover:opacity-90"
              }`}
            >
              {justAdded ? "Added to bag ✓" : `Add to bag · ${formatInrFromPaise(product.pricePaise)}`}
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="flex w-14 items-center justify-center bg-[var(--ta-ui-surface)] transition hover:opacity-80"
              aria-label="Toggle wishlist"
            >
              <Heart
                className={`h-5 w-5 ${
                  isWishlisted ? "fill-[#E86870] text-[#E86870]" : "text-[var(--ta-ui-fg)]"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Related Outfits */}
      <section className="mt-16 pt-10">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            You may also like
          </h2>
          <Link
            href={product.genderTags.includes("WOMEN") ? "/women" : "/men"}
            className="text-xs font-medium uppercase tracking-wider text-[var(--ta-ui-muted)] hover:text-[var(--ta-ui-fg)]"
          >
            View more
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {relatedOutfits.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)] p-3 md:hidden">
        <div className="bg-[var(--ta-ui-surface)] px-3 py-3 text-xs font-semibold">
          {selectedSize}
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider ${
            justAdded
              ? "bg-[#70C99C] text-black"
              : "bg-[var(--ta-ui-invert-bg)] text-[var(--ta-ui-invert-fg)]"
          }`}
        >
          {justAdded ? "Added ✓" : `Add to bag · ${formatInrFromPaise(product.pricePaise)}`}
        </button>
      </div>
    </div>
  );
}
