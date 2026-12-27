"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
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

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 pb-24 sm:px-6 md:py-10">
      <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
        <Link href="/shop" className="hover:text-[#F3F0E9]">
          SHOP
        </Link>{" "}
        // {product.category} // {product.sku}
      </div>

      <div className="grid gap-8 md:grid-cols-12">
        {/* Left: Full Real Multi-Photo Gallery */}
        <div className="md:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#27272A] bg-[#141416]">
            <span className="pointer-events-none absolute left-3 top-3 z-10 h-4 w-4 border-l border-t border-[#F3F0E9]" />
            <span className="pointer-events-none absolute right-3 top-3 z-10 h-4 w-4 border-r border-t border-[#F3F0E9]" />
            <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-4 w-4 border-b border-l border-[#F3F0E9]" />
            <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-4 w-4 border-b border-r border-[#F3F0E9]" />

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
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 border border-[#3F3F46] bg-black/75 p-2 text-white hover:border-white"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImgIdx((i) => (i + 1) % gallery.length)}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 border border-[#3F3F46] bg-black/75 p-2 text-white hover:border-white"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            <div className="absolute bottom-3 right-3 bg-black/80 px-2.5 py-1 font-mono text-[10px] uppercase text-[#F3F0E9]">
              {activeImgIdx + 1} / {gallery.length}
            </div>
          </div>

          {/* Clickable Thumbnail Strip of ALL Pictures */}
          <div className="mt-3 grid grid-cols-4 gap-3">
            {gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}_${idx}`}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                className={`aspect-[4/5] overflow-hidden border bg-[#141416] transition ${
                  activeImgIdx === idx
                    ? "border-[#F3F0E9]"
                    : "border-[#27272A] opacity-70 hover:opacity-100"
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

        {/* Right: Specs, Offer Hashtags & Size Selector */}
        <div className="md:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            {product.sku}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-baseline gap-3">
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

          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.offerTags.map((tag) => (
              <Link
                key={tag}
                href={`/offers?tag=${tag}`}
                className="border border-[#3F3F46] px-2 py-0.5 font-mono text-[10px] uppercase text-[#D4D4D8] hover:border-[#F3F0E9]"
              >
                #{tag}
              </Link>
            ))}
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

          <div className="mt-6 hidden gap-3 md:flex">
            <button
              type="button"
              onClick={() => {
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
              }}
              className={`flex-1 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] transition ${
                justAdded
                  ? "bg-[#70C99C] text-[#060708]"
                  : "bg-[#F3F0E9] text-[#060708] hover:bg-white"
              }`}
            >
              {justAdded
                ? "ADDED TO BAG ✓"
                : `ADD TO BAG [ ] — ${formatInrFromPaise(product.pricePaise)}`}
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="flex w-14 items-center justify-center border border-[#3F3F46] hover:border-[#F3F0E9]"
              aria-label="Toggle wishlist"
            >
              <Heart
                className={`h-5 w-5 ${
                  isWishlisted ? "fill-[#E86870] text-[#E86870]" : "text-[#F3F0E9]"
                }`}
              />
            </button>
          </div>

          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            USE CODE: THREAD10 FOR 10% OFF • EXTRA 5% OFF ON PREPAID UPI
          </p>
        </div>
      </div>

      {/* Related Outfits / Recommendations */}
      <section className="mt-16 border-t border-[#27272A] pt-10">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              COMPLETE THE FIT // SIMILAR PIECES
            </p>
            <h2 className="mt-1 font-display text-2xl font-black uppercase sm:text-3xl">
              YOU MAY ALSO LIKE
            </h2>
          </div>
          <Link
            href={product.genderTags.includes("WOMEN") ? "/women" : "/men"}
            className="font-mono text-xs uppercase tracking-[0.16em] underline"
          >
            VIEW MORE -&gt;
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {relatedOutfits.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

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
