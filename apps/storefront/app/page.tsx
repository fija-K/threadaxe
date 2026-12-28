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
      eyebrow: "Drop 01 · Winter Collection",
      headline: "50% | 40% | 30% Off",
      sub: "Unisex gothic streetwear and distressed knits",
    },
    {
      img: "/images/posters/poster-11-combined-pink-mystery.jpg",
      eyebrow: "ThreadAxe Night Flash",
      headline: "Cut Through the Ordinary",
      sub: "Raw frayed hems and heavyweight cotton",
    },
  ];

  const activeHero = heroCampaigns[heroSlide];

  return (
    <div className="pb-12">
      {/* Full-bleed Campaign Hero */}
      <section className="relative h-[68vh] min-h-[460px] max-h-[840px] w-full overflow-hidden bg-black sm:h-[82vh]">
        <Image
          src={activeHero.img}
          alt={activeHero.headline}
          fill
          priority
          sizes="100vw"
          className="mx-auto max-w-[1800px] object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/20" />

        <div className="absolute inset-x-0 bottom-10 mx-auto flex max-w-[1440px] flex-col items-center px-4 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-200">
            {activeHero.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {activeHero.headline}
          </h1>
          <p className="mt-2 text-sm text-zinc-200">{activeHero.sub}</p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/men"
              className="bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-zinc-200"
            >
              Shop Men
            </Link>
            <Link
              href="/women"
              className="bg-black/65 px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
            >
              Shop Women
            </Link>
          </div>

          <div className="mt-5 flex gap-2">
            {([0, 1] as const).map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setHeroSlide(idx)}
                className={`h-1 w-8 transition ${
                  heroSlide === idx ? "bg-white" : "bg-white/35"
                }`}
                aria-label={`Campaign slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Clean Member Access Strip */}
      <section className="bg-[var(--ta-ui-surface)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <p className="text-sm font-medium">
            {user
              ? `Welcome back, ${user.name}`
              : "Sign in to ThreadAxe Club for early drop access"}
          </p>
          <button
            type="button"
            onClick={() => setSignInOpen(true)}
            className="bg-[var(--ta-ui-invert-bg)] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--ta-ui-invert-fg)]"
          >
            {user ? "Account" : "Sign in"}
          </button>
        </div>
      </section>

      {/* Offers Collection Strip (Clean, No Border Clutter) */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Offers
          </h2>
          <Link
            href="/offers?tag=ALL"
            className="text-xs font-medium uppercase tracking-wider text-[var(--ta-ui-muted)] hover:text-[var(--ta-ui-fg)]"
          >
            View all
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/offers?tag=BOGO"
            className="group bg-[var(--ta-ui-surface)] p-6 transition hover:opacity-85"
          >
            <p className="font-display text-2xl font-bold tracking-tight">Buy 1 Get 1</p>
            <p className="mt-1 text-xs text-[var(--ta-ui-muted)]">Selected tees &amp; knits</p>
          </Link>

          <Link
            href="/offers?tag=60OFF"
            className="group bg-[var(--ta-ui-surface)] p-6 transition hover:opacity-85"
          >
            <p className="font-display text-2xl font-bold tracking-tight">50% – 60% Off</p>
            <p className="mt-1 text-xs text-[var(--ta-ui-muted)]">Winter drop &amp; mesh</p>
          </Link>

          <Link
            href="/offers?tag=THREAD10"
            className="group bg-[var(--ta-ui-surface)] p-6 transition hover:opacity-85"
          >
            <p className="font-display text-2xl font-bold tracking-tight">Extra 10% Off</p>
            <p className="mt-1 text-xs text-[var(--ta-ui-muted)]">Code: THREAD10</p>
          </Link>

          <Link
            href="/offers?tag=PREPAID5"
            className="group bg-[var(--ta-ui-surface)] p-6 transition hover:opacity-85"
          >
            <p className="font-display text-2xl font-bold tracking-tight">+5% Prepaid</p>
            <p className="mt-1 text-xs text-[var(--ta-ui-muted)]">Instant UPI discount</p>
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            New Arrivals
          </h2>
          <div className="flex gap-5 text-xs font-medium uppercase tracking-wider text-[var(--ta-ui-muted)]">
            <Link href="/men" className="hover:text-[var(--ta-ui-fg)]">
              Shop Men
            </Link>
            <Link href="/women" className="hover:text-[var(--ta-ui-fg)]">
              Shop Women
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {[products[0], products[4], products[2], products[6]]
            .filter(Boolean)
            .map((product) => (
              <ProductCard key={`new_${product.id}`} product={product} />
            ))}
        </div>
      </section>

      {/* Customer Fit-Check Reels */}
      <CustomerReelsSection />

      <SignInModal isOpen={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  );
}
