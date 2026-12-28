"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { MOCK_PRODUCTS, type OfferHashtag } from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { useProducts } from "@/src/hooks/use-catalog";

const OFFER_GROUPS: { tag: "ALL" | OfferHashtag; label: string; desc: string }[] = [
  { tag: "BOGO", label: "Buy 1 Get 1 Free", desc: "Buy 1 Get 1 Free on selected tees & knits" },
  { tag: "60OFF", label: "50% – 60% Off", desc: "Flat 50% to 60% off winter & mesh drops" },
  { tag: "THREAD10", label: "Extra 10% Off", desc: "Use code THREAD10 at checkout" },
  { tag: "PREPAID5", label: "+5% Prepaid", desc: "Instant 5% off on prepaid UPI orders" },
  { tag: "ALL", label: "All Offers", desc: "All active Drop 01 deals" },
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

  const activeMeta = OFFER_GROUPS.find((t) => t.tag === activeTag) ?? OFFER_GROUPS[0];

  const matchingProducts = products.filter(
    (p) => activeTag === "ALL" || p.offerTags.includes(activeTag)
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6">
      <div className="pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--ta-ui-muted)]">
          Offer Collection
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {activeMeta.label}
        </h1>
        <p className="mt-2 text-sm text-[var(--ta-ui-muted)]">{activeMeta.desc}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
        {OFFER_GROUPS.map((t) => (
          <button
            key={t.tag}
            type="button"
            onClick={() => router.push(`/offers?tag=${t.tag}`)}
            className={`px-4 py-2 transition ${
              activeTag === t.tag
                ? "bg-[var(--ta-ui-invert-bg)] text-[var(--ta-ui-invert-fg)]"
                : "bg-[var(--ta-ui-surface)] text-[var(--ta-ui-fg)] hover:opacity-80"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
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
        <div className="mx-auto max-w-[1440px] px-4 py-12 text-xs text-[var(--ta-ui-muted)]">
          Loading offer...
        </div>
      }
    >
      <OffersContent />
    </Suspense>
  );
}
