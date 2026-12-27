"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MOCK_PRODUCTS,
  WARDROBE_CATEGORIES,
  type WardrobeCategoryKey,
} from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { CustomerReelsSection } from "@/src/components/CustomerReelsSection";
import { SignInModal } from "@/src/components/SignInModal";
import { useProducts } from "@/src/hooks/use-catalog";
import { useCommunityStore } from "@/src/store/community-store";

export default function StorefrontHomePage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const user = useCommunityStore((s) => s.user);

  const [selectedMenWardrobe, setSelectedMenWardrobe] =
    useState<WardrobeCategoryKey>("ALL");
  const [selectedWomenWardrobe, setSelectedWomenWardrobe] =
    useState<WardrobeCategoryKey>("ALL");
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

  const menWardrobeList = WARDROBE_CATEGORIES.filter((w) => w.gender === "MEN");
  const womenWardrobeList = WARDROBE_CATEGORIES.filter((w) => w.gender === "WOMEN");

  const menProducts = products.filter((p) => {
    const genderOk = p.genderTags.includes("MEN");
    const catOk =
      selectedMenWardrobe === "ALL" || p.wardrobeCategory === selectedMenWardrobe;
    return genderOk && catOk;
  });

  const womenProducts = products.filter((p) => {
    const genderOk = p.genderTags.includes("WOMEN");
    const catOk =
      selectedWomenWardrobe === "ALL" || p.wardrobeCategory === selectedWomenWardrobe;
    return genderOk && catOk;
  });

  const menPosters = [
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
  ];

  const womenPosters = [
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
      <section className="relative h-[84vh] min-h-[560px] max-h-[860px] w-full overflow-hidden border-b border-[#27272A] bg-black">
        <img
          src={activeHero.img}
          alt={activeHero.headline}
          className="mx-auto h-full w-full max-w-[1800px] object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25" />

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
            <Link
              href="/men"
              className="bg-white px-7 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#F3F0E9]"
            >
              SHOP MEN
            </Link>
            <Link
              href="/women"
              className="border border-white bg-black/60 px-7 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black"
            >
              SHOP WOMEN
            </Link>
          </div>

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

      {/* ================= 2B. OFFERS & NEW ARRIVALS (BOGO, 60% OFF) ================= */}
      <section className="border-b border-[#27272A]">
        <div className="grid grid-cols-2 border-b border-[#27272A] bg-[#060708] text-center font-mono text-[11px] font-bold uppercase tracking-[0.16em] md:grid-cols-4">
          <div className="border-b border-r border-[#27272A] p-4 md:border-b-0">
            <span className="text-[#E86870]">OFFER 01 //</span> BUY 1 GET 1 FREE
          </div>
          <div className="border-b border-[#27272A] p-4 md:border-b-0 md:border-r">
            <span className="text-[#E86870]">OFFER 02 //</span> UP TO 60% OFF SITEWIDE
          </div>
          <div className="border-r border-[#27272A] p-4">
            <span className="text-[#70C99C]">CODE: THREAD10 //</span> EXTRA 10% OFF
          </div>
          <div className="p-4">
            <span className="text-[#70C99C]">PREPAID UPI //</span> INSTANT 5% OFF
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                DROP 01 // MEN &amp; WOMEN
              </p>
              <h2 className="mt-1 font-display text-2xl font-black uppercase sm:text-4xl">
                NEW ARRIVALS
              </h2>
            </div>
            <div className="flex gap-3 font-mono text-xs uppercase tracking-[0.14em]">
              <Link href="/men" className="underline">
                MEN PAGE -&gt;
              </Link>
              <Link href="/women" className="underline">
                WOMEN PAGE -&gt;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[products[0], products[4], products[2], products[6]]
              .filter(Boolean)
              .map((product) => (
                <ProductCard key={`new_${product.id}`} product={product} />
              ))}
          </div>
        </div>
      </section>

      {/* ================= 3. MEN SECTION (DEFAULT FIRST) ================= */}
      <section id="men-section" className="border-b border-[#27272A]">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                01 // MEN&apos;S COLLECTION
              </p>
              <h2 className="mt-1 font-display text-2xl font-black uppercase sm:text-4xl">
                MEN // TRENDY POSTERS
              </h2>
            </div>
            <Link
              href="/shop?gender=MEN"
              className="font-mono text-xs uppercase tracking-[0.16em] underline"
            >
              VIEW ALL MEN -&gt;
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* 2 Men's Posters */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {menPosters.map((poster) => (
                <Link
                  key={poster.title}
                  href={poster.href}
                  className="group relative aspect-[3/4] overflow-hidden border border-[#27272A] bg-[#141416]"
                >
                  <img
                    src={poster.img}
                    alt={poster.title}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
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

            {/* Aesthetic Manifesto / Quote Block filling side space */}
            <div className="flex flex-col justify-between border border-[#27272A] bg-[#101010] p-6 lg:col-span-4 lg:p-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                  THREADAXE // MANIFESTO
                </p>
                <blockquote className="mt-4 font-display text-3xl font-black uppercase leading-[1.05] tracking-tight text-[#F3F0E9] xl:text-4xl">
                  &ldquo;BUILT IN THE DARK. WORN WITHOUT PERMISSION.&rdquo;
                </blockquote>
                <p className="mt-4 font-mono text-xs leading-relaxed text-[#A1A1AA]">
                  Heavyweight 340–380 GSM ribbed &amp; waffle knits with raw open-loop frayed
                  hems and matte DTF cybersigil prints. Manufactured in our Jewar unit.
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-[#27272A] pt-5 font-mono text-[11px] uppercase tracking-[0.16em]">
                <div className="flex justify-between text-[#D4D4D8]">
                  <span>SILHOUETTE</span>
                  <span>BOXY DROP-SHOULDER</span>
                </div>
                <div className="flex justify-between text-[#D4D4D8]">
                  <span>HEM FINISH</span>
                  <span>RAW DISTRESSED</span>
                </div>
                <Link
                  href="/shop?gender=MEN"
                  className="mt-4 block w-full bg-[#F3F0E9] py-3 text-center text-xs font-bold text-[#060708] transition hover:bg-white"
                >
                  EXPLORE MEN&apos;S DROP -&gt;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* MEN MOST WANTED WARDROBE */}
        <div id="wardrobe" className="border-t border-[#27272A] bg-black text-white">
          <div className="flex items-center justify-between border-b border-[#27272A] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.26em] sm:px-6">
            <span>MOST WANTED // MEN WARDROBE</span>
            <button
              type="button"
              onClick={() => setSelectedMenWardrobe("ALL")}
              className="text-[10px] underline"
            >
              SHOW ALL MEN
            </button>
          </div>

          <div className="mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-4 py-8 sm:px-6">
            {menWardrobeList.map((item) => {
              const isSelected = selectedMenWardrobe === item.key;
              return (
                <button
                  key={`men_${item.key}`}
                  type="button"
                  onClick={() =>
                    setSelectedMenWardrobe((prev) =>
                      prev === item.key ? "ALL" : item.key
                    )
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
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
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
        </div>

        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F3F0E9]">
              MEN //{" "}
              {selectedMenWardrobe === "ALL"
                ? "ALL PIECES"
                : selectedMenWardrobe.replace("_", " ")}{" "}
              [{menProducts.length}]
            </h3>
            <Link
              href="/custom-studio"
              className="border border-[#3F3F46] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] hover:border-[#F3F0E9]"
            >
              + CUSTOMIZE WITH CYBERSIGIL STICKER
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {menProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. WOMEN SECTION ================= */}
      <section id="women-section" className="border-b border-[#27272A]">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                02 // WOMEN&apos;S COLLECTION
              </p>
              <h2 className="mt-1 font-display text-2xl font-black uppercase sm:text-4xl">
                WOMEN // TRENDY POSTERS
              </h2>
            </div>
            <Link
              href="/shop?gender=WOMEN"
              className="font-mono text-xs uppercase tracking-[0.16em] underline"
            >
              VIEW ALL WOMEN -&gt;
            </Link>
          </div>

          {/* Single Full-Width Women's Hero Poster */}
          <Link
            href={womenPosters[0].href}
            className="group relative block aspect-video w-full overflow-hidden border border-[#27272A] bg-[#141416]"
          >
            <img
              src={womenPosters[0].img}
              alt={womenPosters[0].title}
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F3F0E9]">
                  WOMEN // FEATURED DROP
                </p>
                <h3 className="mt-1 font-display text-2xl font-black uppercase text-white sm:text-4xl">
                  {womenPosters[0].title}
                </h3>
              </div>
              <span className="bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-black">
                SHOP NOW -&gt;
              </span>
            </div>
          </Link>
        </div>

        {/* WOMEN MOST WANTED WARDROBE */}
        <div className="border-t border-[#27272A] bg-black text-white">
          <div className="flex items-center justify-between border-b border-[#27272A] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.26em] sm:px-6">
            <span>MOST WANTED // WOMEN WARDROBE</span>
            <button
              type="button"
              onClick={() => setSelectedWomenWardrobe("ALL")}
              className="text-[10px] underline"
            >
              SHOW ALL WOMEN
            </button>
          </div>

          <div className="mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-4 py-8 sm:px-6">
            {womenWardrobeList.map((item) => {
              const isSelected = selectedWomenWardrobe === item.key;
              return (
                <button
                  key={`women_${item.key}`}
                  type="button"
                  onClick={() =>
                    setSelectedWomenWardrobe((prev) =>
                      prev === item.key ? "ALL" : item.key
                    )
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
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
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
        </div>

        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F3F0E9]">
              WOMEN //{" "}
              {selectedWomenWardrobe === "ALL"
                ? "ALL PIECES"
                : selectedWomenWardrobe.replace("_", " ")}{" "}
              [{womenProducts.length}]
            </h3>
            <Link
              href="/custom-studio"
              className="border border-[#3F3F46] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] hover:border-[#F3F0E9]"
            >
              + CUSTOMIZE WITH CYBERSIGIL STICKER
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {womenProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Final Full-Width Women's Hoodie Poster */}
        <div className="mx-auto max-w-[1440px] px-4 pb-10 sm:px-6">
          <Link
            href="/product/cybersigil-winter-hoodie-08"
            className="group relative block aspect-video w-full overflow-hidden border border-[#27272A] bg-[#141416]"
          >
            <img
              src="/images/posters/poster-1-snow-hero.jpg"
              alt="Winter Cybersigil Hoodie"
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F3F0E9]">
                  FINAL DROP // 380 GSM WINTER FLEECE
                </p>
                <h3 className="mt-1 font-display text-2xl font-black uppercase text-white sm:text-4xl">
                  CYBERSIGIL OVERSIZED HOODIE
                </h3>
              </div>
              <span className="bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-black">
                SHOP HOODIE -&gt;
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ================= 5. OFF DUTY CUSTOMER FIT-CHECK REELS ================= */}
      <CustomerReelsSection />

      <SignInModal isOpen={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  );
}
