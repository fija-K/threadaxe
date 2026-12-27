"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { MOCK_PRODUCTS, type OfferHashtag } from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";

const OFFER_TABS: { tag: "ALL" | OfferHashtag; label: string; desc: string }[] = [
  { tag: "BOGO", label: "#BOGO", desc: "BUY 1 GET 1 FREE ON SELECTED TEES & KNITS" },
  { tag: "60OFF", label: "#60OFF", desc: "UP TO 60% OFF SITEWIDE WINTER & MESH" },
  { tag: "THREAD10", label: "#THREAD10", desc: "EXTRA 10% OFF WITH CODE THREAD10" },
  { tag: "PREPAID5", label: "#PREPAID5", desc: "INSTANT 5% OFF ON PREPAID UPI ORDERS" },
  { tag: "ALL", label: "#ALL_OFFERS", desc: "ALL ACTIVE DROP 01 DEALS" },
];

function OffersContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data: products = MOCK_PRODUCTS } = useProducts();

  const rawTag = (searchParams.get("tag") ?? "BOGO").toUpperCase();
  const activeTag = (
    ["BOGO", "60OFF", "THREAD10", "PREPAID5", "ALL"].includes(rawTag)
      ? rawTag
      : "BOGO"
  ) as "ALL" | OfferHashtag;

  const activeMeta = OFFER_TABS.find((t) => t.tag === activeTag) ?? OFFER_TABS[0];

  const matchingProducts = products.filter(
    (p) => activeTag === "ALL" || p.offerTags.includes(activeTag)
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
      <div className="border-b border-[#27272A] pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E86870]">
          THREADAXE // OFFER COLLECTION
        </p>
        <h1 className="mt-2 font-display text-4xl font-black uppercase sm:text-5xl">
          {activeMeta.label}
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
          {activeMeta.desc}
        </p>
      </div>

      {/* Hashtag Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase">
        {OFFER_TABS.map((t) => (
          <button
            key={t.tag}
            type="button"
            onClick={() => router.push(`/offers?tag=${t.tag}`)}
            className={`border px-3.5 py-2 transition ${
              activeTag === t.tag
                ? "border-[#F3F0E9] bg-[#F3F0E9] font-bold text-[#060708]"
                : "border-[#27272A] text-[#D4D4D8] hover:border-[#F3F0E9]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Matching Product Cards */}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {matchingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default function OffersPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-10 font-mono text-xs uppercase text-[#A1A1AA]">
          LOADING OFFER...
        </div>
      }
    >
      <OffersContent />
    </Suspense>
  );
}
