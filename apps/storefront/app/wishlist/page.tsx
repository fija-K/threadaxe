"use client";

import Link from "next/link";
import { MOCK_PRODUCTS } from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";
import { useBagStore } from "@/src/store/bag-store";

export default function WishlistPage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const wishlistIds = useBagStore((s) => s.wishlistIds);

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
      <div className="border-b border-[#27272A] pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E86870]">
          THREADAXE // SAVED ITEMS
        </p>
        <h1 className="mt-2 font-display text-4xl font-black uppercase sm:text-5xl">
          WISHLIST [{savedProducts.length}]
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-10 border border-[#27272A] p-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
            YOUR WISHLIST IS EMPTY
          </p>
          <p className="mt-2 font-mono text-xs text-[#71717A]">
            Tap the heart icon on any piece to save it here.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/men"
              className="bg-[#F3F0E9] px-5 py-2.5 font-mono text-xs font-bold uppercase text-[#060708]"
            >
              SHOP MEN
            </Link>
            <Link
              href="/women"
              className="border border-[#3F3F46] px-5 py-2.5 font-mono text-xs uppercase text-[#F3F0E9]"
            >
              SHOP WOMEN
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
