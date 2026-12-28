"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Star, X } from "lucide-react";
import { formatInrFromPaise } from "@threadaxe/ui";
import { MOCK_PRODUCTS } from "@/src/lib/catalog";
import { useProducts } from "@/src/hooks/use-catalog";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const QUICK_TAGS = ["Tiger", "Skeleton", "Hoodie", "Waffle", "Baby Tee"];

export function SearchModal({ isOpen, onClose }: Props) {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.genderTags.some((g) => g.toLowerCase().includes(q))
      )
    : products.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/75 backdrop-blur-sm">
      <div className="w-full bg-[var(--ta-ui-bg)] px-4 py-6 text-[var(--ta-ui-fg)] shadow-2xl sm:px-6">
        <div className="mx-auto max-w-[1440px]">
          {/* Search Input Row */}
          <div className="flex items-center gap-3 border-b border-[var(--ta-ui-border)] pb-4">
            <Search className="h-5 w-5 text-[var(--ta-ui-muted)]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search knits, dresses, hoodies, tees..."
              className="flex-1 bg-transparent font-display text-lg outline-none placeholder:text-[var(--ta-ui-muted)] sm:text-xl"
            />
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[var(--ta-ui-muted)] hover:text-[var(--ta-ui-fg)]"
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Quick Suggestions */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--ta-ui-muted)]">Popular:</span>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="bg-[var(--ta-ui-surface)] px-3 py-1 text-xs font-medium transition hover:opacity-80"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="mt-6 max-h-[60vh] overflow-y-auto">
            {matches.length === 0 ? (
              <p className="py-8 text-center text-sm text-[var(--ta-ui-muted)]">
                No pieces found for &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {matches.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={onClose}
                    className="group flex flex-col"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--ta-ui-card-pad)]">
                      <Image
                        src={product.imageUrl}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover object-top transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="pt-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-sm font-medium group-hover:underline">
                          {product.title}
                        </span>
                        <span className="shrink-0 text-sm font-medium">
                          {formatInrFromPaise(product.pricePaise)}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-xs text-[var(--ta-ui-muted)]">
                        <Star className="h-3 w-3 fill-[#E8BD68] text-[#E8BD68]" />
                        <span>{product.rating.toFixed(1)}</span>
                        <span>({product.reviewCount})</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click backdrop to close */}
      <button
        type="button"
        onClick={onClose}
        className="flex-1 cursor-default"
        aria-label="Close search backdrop"
      />
    </div>
  );
}
