"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MOCK_PRODUCTS } from "@/src/lib/catalog";
import { ProductCard } from "@/src/components/ProductCard";
import { CustomerReelsSection } from "@/src/components/CustomerReelsSection";
import { SignInModal } from "@/src/components/SignInModal";
import { useProducts } from "@/src/hooks/use-catalog";
import { useCommunityStore } from "@/src/store/community-store";

export default function StorefrontHomePage() {
  const { data: products = MOCK_PRODUCTS } = useProducts();
  const user = useCommunityStore((s) => s.user);
  const [heroSlide, setHeroSlide] = useState<0 | 1>(0);
  const [signInOpen, setSignInOpen] = useState(false);

  const heroCampaigns = [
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

  const activeHero = heroCampaigns[heroSlide];

  return (
    <div className="pb-16">
      {/* ================= 1. FULL-BLEED CAMPAIGN HERO ================= */}
      <section className="relative h-[68vh] min-h-[460px] max-h-[860px] w-full overflow-hidden border-b border-[#27272A] bg-black sm:h-[82vh]">
        <Image
          src={activeHero.img}
          alt={activeHero.headline}
          fill
          priority
          sizes="100vw"
          className="mx-auto max-w-[1800px] object-cover object-top"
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
                aria-label={`Campaign slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 2. SIGN IN / MEMBER ACCESS ================= */}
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

      {/* ================= 3. AESTHETIC OFFERS GRID ================= */}
      <section className="mx-auto max-w-[1440px] border-b border-[#27272A] px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A1A1AA]">
              LIMITED DROP // ACTIVE DEALS
            </p>
            <h2 className="mt-1 font-display text-2xl font-black uppercase sm:text-4xl">
              EXCLUSIVE OFFERS
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#70C99C]">
            AUTO-APPLIED AT BAG
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/offers?tag=BOGO"
            className="group flex flex-col justify-between border border-[#27272A] bg-[#101010] p-6 transition hover:border-[#F3F0E9]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E86870]">
              01 // BUNDLE DEAL
            </span>
            <div className="my-5">
              <p className="font-display text-4xl font-black uppercase tracking-tight text-[#F3F0E9]">
                BUY 1 GET 1
              </p>
              <p className="mt-1 font-mono text-xs uppercase text-[#A1A1AA]">
                ON SELECTED TEES &amp; KNITS
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F0E9] group-hover:underline">
              SHOP BOGO -&gt;
            </span>
          </Link>

          <Link
            href="/offers?tag=60OFF"
            className="group flex flex-col justify-between border border-[#27272A] bg-[#101010] p-6 transition hover:border-[#F3F0E9]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E86870]">
              02 // SITEWIDE SALE
            </span>
            <div className="my-5">
              <p className="font-display text-4xl font-black uppercase tracking-tight text-[#F3F0E9]">
                50% – 60% OFF
              </p>
              <p className="mt-1 font-mono text-xs uppercase text-[#A1A1AA]">
                WINTER DROP &amp; MESH DRESSES
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F0E9] group-hover:underline">
              SHOP 50–60% OFF -&gt;
            </span>
          </Link>

          <Link
            href="/offers?tag=THREAD10"
            className="group flex flex-col justify-between border border-[#27272A] bg-[#101010] p-6 transition hover:border-[#F3F0E9]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#70C99C]">
              03 // PROMO CODE
            </span>
            <div className="my-5">
              <p className="font-display text-4xl font-black uppercase tracking-tight text-[#F3F0E9]">
                THREAD10
              </p>
              <p className="mt-1 font-mono text-xs uppercase text-[#A1A1AA]">
                EXTRA 10% OFF ALL ORDERS
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F0E9] group-hover:underline">
              SHOP ELIGIBLE -&gt;
            </span>
          </Link>

          <Link
            href="/offers?tag=PREPAID5"
            className="group flex flex-col justify-between border border-[#27272A] bg-[#101010] p-6 transition hover:border-[#F3F0E9]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#70C99C]">
              04 // PREPAID BONUS
            </span>
            <div className="my-5">
              <p className="font-display text-4xl font-black uppercase tracking-tight text-[#F3F0E9]">
                +5% INSTANT
              </p>
              <p className="mt-1 font-mono text-xs uppercase text-[#A1A1AA]">
                ON UPI &amp; CARD CHECKOUT
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F0E9] group-hover:underline">
              SHOP PREPAID -&gt;
            </span>
          </Link>
        </div>
      </section>

      {/* ================= 4. NEW ARRIVALS (MEN + WOMEN) ================= */}
      <section className="mx-auto max-w-[1440px] border-b border-[#27272A] px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              DROP 01 // MEN &amp; WOMEN
            </p>
            <h2 className="mt-1 font-display text-2xl font-black uppercase sm:text-4xl">
              NEW ARRIVALS
            </h2>
          </div>
          <div className="flex gap-4 font-mono text-xs uppercase tracking-[0.16em]">
            <Link href="/men" className="underline">
              EXPLORE MEN -&gt;
            </Link>
            <Link href="/women" className="underline">
              EXPLORE WOMEN -&gt;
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
      </section>

      {/* ================= 5. CUSTOMER FIT-CHECK REELS ================= */}
      <CustomerReelsSection />

      <SignInModal isOpen={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  );
}
