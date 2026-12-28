"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, SlidersHorizontal, Star, X } from "lucide-react";
import { formatInrFromPaise } from "@threadaxe/ui";
import {
  MOCK_PRODUCTS,
  type GarmentCategory,
  type GarmentColor,
} from "@/src/lib/catalog";
import { useProducts } from "@/src/hooks/use-catalog";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type SortOption = "featured" | "price_asc" | "price_desc" | "top_rated";
type PriceFilter = "ALL" | "UNDER_1000" | "1000_1500" | "OVER_1500";

const QUICK_TAGS = ["Tiger", "Skeleton", "Hoodie", "Waffle", "Baby Tee"];

export function SearchModal({ isOpen, onClose }: Props) {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [genderFilter, setGenderFilter] = useState<"ALL" | "MEN" | "WOMEN">("ALL");
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | GarmentCategory>("ALL");
  const [colorFilter, setColorFilter] = useState<"ALL" | GarmentColor>("ALL");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("ALL");
  const [minRating, setMinRating] = useState<0 | 4.8>(0);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function clearAll() {
    setQuery("");
    setSortBy("featured");
    setGenderFilter("ALL");
    setCategoryFilter("ALL");
    setColorFilter("ALL");
    setPriceFilter("ALL");
    setMinRating(0);
  }

  const q = query.trim().toLowerCase();

  const filtered = products
    .filter((p) => {
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.genderTags.some((g) => g.toLowerCase().includes(q));

      const matchGender =
        genderFilter === "ALL" || p.genderTags.includes(genderFilter);
      const matchCategory =
        categoryFilter === "ALL" || p.category === categoryFilter;
      const matchColor = colorFilter === "ALL" || p.color === colorFilter;
      const priceInr = p.pricePaise / 100;
      const matchPrice =
        priceFilter === "ALL" ||
        (priceFilter === "UNDER_1000" && priceInr < 1000) ||
        (priceFilter === "1000_1500" && priceInr >= 1000 && priceInr <= 1500) ||
        (priceFilter === "OVER_1500" && priceInr > 1500);
      const matchRating = p.rating >= minRating;

      return (
        matchQuery &&
        matchGender &&
        matchCategory &&
        matchColor &&
        matchPrice &&
        matchRating
      );
    })
    .sort((a, b) => {
      if (sortBy === "price_asc") return a.pricePaise - b.pricePaise;
      if (sortBy === "price_desc") return b.pricePaise - a.pricePaise;
      if (sortBy === "top_rated") return b.rating - a.rating || b.reviewCount - a.reviewCount;
      return 0;
    });

  const hasActiveFilters =
    Boolean(q) ||
    sortBy !== "featured" ||
    genderFilter !== "ALL" ||
    categoryFilter !== "ALL" ||
    colorFilter !== "ALL" ||
    priceFilter !== "ALL" ||
    minRating > 0;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/75 backdrop-blur-sm">
      <div className="flex h-[100dvh] w-full flex-col bg-[var(--ta-ui-bg)] px-4 py-4 text-[var(--ta-ui-fg)] shadow-2xl sm:h-auto sm:px-6 sm:py-6">
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col overflow-hidden">
          {/* Search Input Row */}
          <div className="flex items-center gap-3 border-b border-[var(--ta-ui-border)] pb-3 sm:pb-4">
            <Search className="h-5 w-5 shrink-0 text-[var(--ta-ui-muted)]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search knits, dresses, hoodies..."
              className="flex-1 bg-transparent font-display text-base outline-none placeholder:text-[var(--ta-ui-muted)] sm:text-xl"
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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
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

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs text-[var(--ta-ui-muted)] underline hover:text-[var(--ta-ui-fg)]"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* E-Commerce Filters & Sort Bar (1-row swipeable on mobile) */}
          <div className="mt-3 flex items-center gap-2 overflow-x-auto bg-[var(--ta-ui-surface)] p-2.5 text-xs sm:mt-4 sm:flex-wrap sm:p-3">
            <span className="flex shrink-0 items-center gap-1.5 font-medium text-[var(--ta-ui-muted)]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Filters</span>
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort results"
              className="bg-[var(--ta-ui-bg)] px-2.5 py-1.5 text-xs font-medium outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="top_rated">Rating: Highest First</option>
            </select>

            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value as "ALL" | "MEN" | "WOMEN")}
              aria-label="Filter by gender"
              className="bg-[var(--ta-ui-bg)] px-2.5 py-1.5 text-xs font-medium outline-none"
            >
              <option value="ALL">Gender: All</option>
              <option value="MEN">Men</option>
              <option value="WOMEN">Women</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as "ALL" | GarmentCategory)}
              aria-label="Filter by category"
              className="bg-[var(--ta-ui-bg)] px-2.5 py-1.5 text-xs font-medium outline-none"
            >
              <option value="ALL">Category: All</option>
              <option value="KNITS">Knits</option>
              <option value="TEES">Tees</option>
              <option value="HOODIES">Hoodies</option>
              <option value="DRESSES">Dresses</option>
            </select>

            <select
              value={colorFilter}
              onChange={(e) => setColorFilter(e.target.value as "ALL" | GarmentColor)}
              aria-label="Filter by color"
              className="bg-[var(--ta-ui-bg)] px-2.5 py-1.5 text-xs font-medium outline-none"
            >
              <option value="ALL">Color: All</option>
              <option value="Black">Black</option>
              <option value="Charcoal">Charcoal</option>
              <option value="Bone">Bone</option>
              <option value="White">White</option>
            </select>

            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              aria-label="Filter by price"
              className="bg-[var(--ta-ui-bg)] px-2.5 py-1.5 text-xs font-medium outline-none"
            >
              <option value="ALL">Price: All</option>
              <option value="UNDER_1000">Under ₹1,000</option>
              <option value="1000_1500">₹1,000 – ₹1,500</option>
              <option value="OVER_1500">₹1,500+</option>
            </select>

            <button
              type="button"
              onClick={() => setMinRating((r) => (r === 4.8 ? 0 : 4.8))}
              className={`px-2.5 py-1.5 text-xs font-medium transition ${
                minRating === 4.8
                  ? "bg-[var(--ta-ui-invert-bg)] text-[var(--ta-ui-invert-fg)]"
                  : "bg-[var(--ta-ui-bg)] text-[var(--ta-ui-fg)]"
              }`}
            >
              4.8★ &amp; up
            </button>

            <span className="ml-auto text-xs text-[var(--ta-ui-muted)]">
              {filtered.length} {filtered.length === 1 ? "result" : "results"}
            </span>
          </div>

          {/* Results */}
          <div className="mt-4 flex-1 overflow-y-auto sm:mt-5 sm:max-h-[55vh]">
            {filtered.length === 0 ? (
              <p className="py-10 text-center text-sm text-[var(--ta-ui-muted)]">
                No pieces match your search and filters.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {filtered.map((product) => (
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
