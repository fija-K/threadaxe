"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MOCK_PRODUCTS,
  WARDROBE_CATEGORIES,
  type WardrobeCategoryKey,
} from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { ProductReelsTheater } from "@/src/components/ProductReelsTheater";
import { CustomerReelsSection } from "@/src/components/CustomerReelsSection";
import { SignInModal } from "@/src/components/SignInModal";
import { useProducts } from "@/src/hooks/use-catalog";
import { useCommunityStore } from "@/src/store/community-store";

export default function StorefrontHomePage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const user = useCommunityStore((s) => s.user);

  // Default section = MEN (with 1-click toggle to WOMEN)
  const [activeGender, setActiveGender] = useState<"MEN" | "WOMEN">("MEN");
  const [selectedWardrobe, setSelectedWardrobe] = useState<WardrobeCategoryKey>("ALL");
  const [heroSlide, setHeroSlide] = useState<0 | 1>(0);
  const [signInOpen, setSignInOpen] = useState(false);

  const heroPosters = [
    {
      img: "/images/posters/poster-10-combined-dark-mystery.jpg",
      tag: "DROP 01 // DARK MYSTERY",
      headline: "50% | 40% | 30% OFF",
      sub: "UNISEX GOTHIC STREETWEAR & DISTRESSED KNITS",
    },
    {
      img: "/images/posters/poster-11-combined-pink-mystery.jpg",
      tag: "THREADAXE x NIGHT FLASH",
      headline: "CUT THROUGH THE ORDINARY",
      sub: "RAW FRAYED HEMS • Y2K CYBERSIGIL PRINTS",
    },
  ];

  const activeHero = heroPosters[heroSlide];

  const wardrobeList = WARDROBE_CATEGORIES.filter((w) => w.gender === activeGender);

  const filteredProducts = products.filter((p) => {
    const genderOk = p.genderTags.includes(activeGender) || p.genderTags.includes("UNISEX");
    const catOk = selectedWardrobe === "ALL" || p.wardrobeCategory === selectedWardrobe;
    return genderOk && catOk;
  });

  const trendyPosters =
    activeGender === "MEN"
      ? [
          {
            img: "/images/posters/poster-4-male-tiger-hero.jpg",
            title: "CHROME TIGER KNIT",
            href: "/product/chrome-fang-tiger-distressed-knit",
          },
          {
            img: "/images/posters/poster-6-male-skull-campaign.jpg",
            title: "SKULL HELMET KNIT",
            href: "/product/feverstar-skull-helmet-knit",
          },
        ]
      : [
          {
            img: "/images/posters/poster-7-pink-skeleton-dress.jpg",
            title: "X-RAY SKELETON DRESS",
            href: "/product/xray-skeleton-mesh-dress",
          },
          {
            img: "/images/posters/poster-8-pink-studded-skull-tee.jpg",
            title: "STUDDED SKULL V-NECK",
            href: "/product/studded-skull-vneck-tee",
          },
          {
            img: "/images/posters/poster-9-crimson-swag-tee.jpg",
            title: "SWAG STAR BABY TEE",
            href: "/product/swag-star-cropped-baby-tee",
          },
          {
            img: "/images/posters/poster-1-snow-hero.jpg",
            title: "WINTER CYBERSIGIL HOODIE",
            href: "/product/cybersigil-winter-hoodie-08",
          },
        ];

  return (
    <div className="pb-16">
      {/* ================= 1. REPRESENT / DOLLS KILL FULL-BLEED CINEMATIC HERO ================= */}
      <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden border-b border-[#27272A] bg-black">
        <img
          src={activeHero.img}
          alt={activeHero.headline}
          className="h-full w-full object-cover object-center transition-transform duration-[4000ms] ease-out scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40" />

        <div className="absolute inset-x-0 bottom-10 mx-auto flex max-w-[1440px] flex-col items-center px-4 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#F3F0E9]">
            {activeHero.tag}
          </p>
          <h1 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-7xl">
            {activeHero.headline}
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D4D4D8]">
            {activeHero.sub}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveGender("MEN");
                setSelectedWardrobe("ALL");
                document.getElementById("wardrobe")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-white px-7 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#F3F0E9]"
            >
              SHOP MEN [DEFAULT]
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveGender("WOMEN");
                setSelectedWardrobe("ALL");
                document.getElementById("wardrobe")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-white bg-black/60 px-7 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black"
            >
              SHOP WOMEN
            </button>
          </div>

          {/* Ambient Hero Slide Switcher */}
          <div className="mt-5 flex gap-2">
            {([0, 1] as const).map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setHeroSlide(idx)}
                className={`h-1.5 w-8 transition ${
                  heroSlide === idx ? "bg-white" : "bg-white/35"
                }`}
                aria-label={`Hero slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 2. REPRESENT-STYLE SIGN IN / MEMBER BAR ================= */}
      <section className="border-b border-[#27272A] bg-[#101010]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              THREADAXE CLUB // EARLY DROP ACCESS
            </p>
            <p className="mt-0.5 font-display text-sm font-bold uppercase">
              {user
                ? `WELCOME BACK, ${user.name.toUpperCase()} (${user.email})`
                : "SIGN IN TO UNLOCK DROP ALERTS & CUSTOM DTF TRACKING"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSignInOpen(true)}
            className="border border-[#F3F0E9] px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F3F0E9] transition hover:bg-[#F3F0E9] hover:text-[#060708]"
          >
            {user ? "MEMBER PROFILE" : "SIGN IN / JOIN"}
          </button>
        </div>
      </section>

      {/* ================= 3. MEN (DEFAULT) / WOMEN SWITCHER + TRENDY POSTERS ================= */}
      <section id="wardrobe" className="mx-auto max-w-[1440px] border-b border-[#27272A] px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              SELECT COLLECTION // {activeGender} SECTION
            </p>
            <h2 className="mt-1 font-display text-2xl font-black uppercase sm:text-4xl">
              TRENDY POSTERS &amp; WARDROBE
            </h2>
          </div>

          <div className="flex border border-[#3F3F46]">
            {(["MEN", "WOMEN"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setActiveGender(g);
                  setSelectedWardrobe("ALL");
                }}
                className={`px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] transition ${
                  activeGender === g
                    ? "bg-[#F3F0E9] text-[#060708]"
                    : "text-[#A1A1AA] hover:text-[#F3F0E9]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Trendy Posters Grid */}
        <div
          className={`grid gap-4 ${
            trendyPosters.length === 2 ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {trendyPosters.map((poster) => (
            <Link
              key={poster.title}
              href={poster.href}
              className="group relative aspect-[4/3] overflow-hidden border border-[#27272A] bg-[#141416]"
            >
              <img
                src={poster.img}
                alt={poster.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="font-display text-base font-bold uppercase text-white">
                  {poster.title}
                </span>
                <span className="bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-black">
                  SHOP -&gt;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= 4. DOLLS KILL "MOST WANTED" SWAPPABLE WARDROBE STRIP ================= */}
      <section className="border-b border-[#27272A] bg-black text-white">
        <div className="flex items-center justify-between border-b border-[#27272A] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.26em] sm:px-6">
          <span>MOST WANTED // {activeGender} WARDROBE</span>
          <button
            type="button"
            onClick={() => setSelectedWardrobe("ALL")}
            className="text-[10px] underline"
          >
            SHOW ALL ({activeGender})
          </button>
        </div>

        {/* Pure Black Horizontal Scrollable Cutout Categories */}
        <div className="mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-4 py-8 sm:px-6">
          {wardrobeList.map((item) => {
            const isSelected = selectedWardrobe === item.key;
            return (
              <button
                key={`${item.gender}_${item.key}`}
                type="button"
                onClick={() =>
                  setSelectedWardrobe((prev) => (prev === item.key ? "ALL" : item.key))
                }
                className={`group flex w-44 shrink-0 flex-col items-center border p-2 text-center transition sm:w-52 ${
                  isSelected
                    ? "border-white bg-[#141416]"
                    : "border-transparent hover:border-[#3F3F46]"
                }`}
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-black">
                  <img
                    src={item.cutoutImage}
                    alt={item.label}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 font-display text-sm font-bold uppercase tracking-wider text-white">
                  {item.label}
                </span>
                <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= 5. FILTERED CATEGORY CLOTHES GRID ================= */}
      <section className="mx-auto max-w-[1440px] border-b border-[#27272A] px-4 py-10 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F3F0E9]">
            {activeGender} //{" "}
            {selectedWardrobe === "ALL"
              ? "ALL PIECES"
              : selectedWardrobe.replace("_", " ")}{" "}
            [{filteredProducts.length}]
          </h3>
          <Link
            href="/custom-studio"
            className="border border-[#3F3F46] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] hover:border-[#F3F0E9]"
          >
            + CUSTOMIZE WITH CYBERSIGIL STICKER
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ================= 6. OFF DUTY CUSTOMER FIT-CHECK REELS ================= */}
      <CustomerReelsSection />

      {/* ================= 7. COD-STYLE TACTICAL PRODUCT REELS ================= */}
      <ProductReelsTheater />

      <SignInModal isOpen={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  );
}
