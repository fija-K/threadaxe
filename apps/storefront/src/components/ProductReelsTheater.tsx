"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { formatInrFromPaise } from "@threadaxe/ui";
import { useProductReels, useProducts } from "@/src/hooks/use-catalog";
import { GarmentPreview } from "@/src/components/GarmentGraphic";
import { useBagStore } from "@/src/store/bag-store";
import type { GarmentSize } from "@/src/lib/catalog";

const SIZES: GarmentSize[] = ["S", "M", "L", "XL"];

export function ProductReelsTheater() {
  const { data: reels = [] } = useProductReels();
  const { data: products = [] } = useProducts();
  const addItem = useBagStore((s) => s.addItem);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>("M");

  const activeReel = reels[activeIndex] ?? reels[0];
  const activeProduct =
    products.find((p) => p.slug === activeReel?.productSlug) ?? products[0];

  // Auto-advance reel progress bar like Call of Duty tactical briefing / media showcase
  useEffect(() => {
    if (!isPlaying || reels.length === 0) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % reels.length);
          return 0;
        }
        return prev + 2;
      });
    }, 120);
    return () => clearInterval(timer);
  }, [isPlaying, reels.length]);

  if (!activeReel || !activeProduct) return null;

  return (
    <section className="mx-auto max-w-[1440px] border-b border-[#27272A] bg-[#060708]">
      {/* Tactical Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 animate-pulse bg-[#B3262E]" />
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F3F0E9]">
            PRODUCT REELS // TACTICAL DROP BRIEFING
          </p>
        </div>
        <Link
          href="/reels"
          className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] underline hover:text-[#F3F0E9]"
        >
          FULLSCREEN REELS MODE -&gt;
        </Link>
      </div>

      {/* COD-Style Split Theater: Left Cinematic Stage + Right Loadout Selector */}
      <div className="grid md:grid-cols-12">
        {/* Left: Cinematic HUD Stage */}
        <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden border-b border-[#27272A] bg-[#111113] p-5 md:col-span-8 md:min-h-[480px] md:border-b-0 md:border-r">
          {/* HUD Corner Brackets */}
          <span className="pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 border-l-2 border-t-2 border-[#F3F0E9]" />
          <span className="pointer-events-none absolute right-3 top-3 z-10 h-5 w-5 border-r-2 border-t-2 border-[#F3F0E9]" />
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-5 w-5 border-b-2 border-l-2 border-[#F3F0E9]" />
          <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 border-b-2 border-r-2 border-[#F3F0E9]" />

          {/* Top Telemetry Overlay */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8]">
            <span>
              {activeReel.code} // {activeReel.modelLabel}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((v) => !v)}
                className="flex h-7 w-7 items-center justify-center border border-[#3F3F46] bg-[#060708]/80 hover:border-[#F3F0E9]"
                aria-label={isPlaying ? "Pause reel" : "Play reel"}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsMuted((v) => !v)}
                className="flex h-7 w-7 items-center justify-center border border-[#3F3F46] bg-[#060708]/80 hover:border-[#F3F0E9]"
                aria-label={isMuted ? "Unmute reel" : "Mute reel"}
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {/* Center Garment Showcase (Animated Front/Back Motion) */}
          <div className="relative my-4 flex flex-1 items-center justify-center">
            <div className="h-72 w-64 border border-[#27272A] shadow-2xl sm:h-80 sm:w-72">
              <GarmentPreview
                category={activeProduct.category}
                sigilId={activeProduct.sigilId}
                view={progress > 50 ? "front" : "back"}
                tone={activeProduct.garmentTone}
                chrome={activeProduct.stickerFinish === "CHROME FOIL"}
              />
            </div>
          </div>

          {/* Bottom Caption + Progress Bar */}
          <div className="relative z-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                  FEATURED LOADOUT // {activeProduct.sku}
                </p>
                <h3 className="mt-1 font-display text-2xl font-black uppercase tracking-tight text-[#F3F0E9]">
                  {activeReel.caption}
                </h3>
              </div>
              <Link
                href={`/product/${activeProduct.slug}`}
                className="border border-[#F3F0E9] bg-[#060708]/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F0E9] hover:bg-[#F3F0E9] hover:text-[#060708]"
              >
                INSPECT SPECS -&gt;
              </Link>
            </div>

            {/* Segmented Progress Bar */}
            <div className="mt-4 grid grid-cols-4 gap-1.5">
              {reels.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setProgress(0);
                  }}
                  className="h-1.5 w-full overflow-hidden bg-[#27272A]"
                  aria-label={`Select ${r.code}`}
                >
                  <div
                    className="h-full bg-[#F3F0E9] transition-all duration-100"
                    style={{
                      width:
                        idx < activeIndex
                          ? "100%"
                          : idx === activeIndex
                          ? `${progress}%`
                          : "0%",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Tactical Loadout / Quick-Equip Panel */}
        <div className="flex flex-col justify-between p-5 md:col-span-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              REEL CHAPTERS // SELECT
            </p>
            <div className="mt-3 divide-y divide-[#27272A] border border-[#27272A]">
              {reels.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setProgress(0);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2.5 text-left font-mono text-[11px] uppercase transition ${
                    idx === activeIndex
                      ? "bg-[#F3F0E9] font-bold text-[#060708]"
                      : "bg-[#060708] text-[#D4D4D8] hover:bg-[#141416]"
                  }`}
                >
                  <span>{r.code}</span>
                  <span>{r.duration}</span>
                </button>
              ))}
            </div>

            <div className="mt-5 border border-[#27272A] p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-lg font-bold uppercase">
                  {activeProduct.title}
                </span>
                <span className="font-mono text-sm font-bold">
                  {formatInrFromPaise(activeProduct.pricePaise)}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase text-[#A1A1AA]">
                {activeProduct.gsm} GSM • {activeProduct.stickerFinish}
              </p>

              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`border py-2 font-mono text-xs font-bold ${
                      selectedSize === sz
                        ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708]"
                        : "border-[#3F3F46] text-[#F3F0E9]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  addItem({
                    key: `${activeProduct.id}_${selectedSize}`,
                    productId: activeProduct.id,
                    slug: activeProduct.slug,
                    title: activeProduct.title,
                    sku: activeProduct.sku,
                    size: selectedSize,
                    unitPricePaise: activeProduct.pricePaise,
                  })
                }
                className="mt-3 w-full bg-[#F3F0E9] py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#060708] transition hover:bg-white"
              >
                EQUIP // ADD TO BAG [{selectedSize}]
              </button>
            </div>
          </div>

          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
            API-READY MEDIA STREAM // ADMIN MANAGED
          </p>
        </div>
      </div>
    </section>
  );
}
