"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, Plus, Volume2, VolumeX, X } from "lucide-react";
import { MOCK_PRODUCTS } from "@/src/lib/catalog";
import { useCommunityStore } from "@/src/store/community-store";

export function CustomerReelsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { customerReels, submitCustomerReel } = useCommunityStore();
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [showUpload, setShowUpload] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [handle, setHandle] = useState("");
  const [selectedSlug, setSelectedSlug] = useState(MOCK_PRODUCTS[0].slug);
  const [caption, setCaption] = useState("");
  const [previewUrl, setPreviewUrl] = useState("/images/posters/poster-1-snow-hero.jpg");

  const approvedReels = customerReels.filter((r) => r.status === "APPROVED");

  function scrollByDir(dir: -1 | 1) {
    scrollRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  }

  function handleSubmitReel(e: FormEvent) {
    e.preventDefault();
    const product = MOCK_PRODUCTS.find((p) => p.slug === selectedSlug) ?? MOCK_PRODUCTS[0];
    submitCustomerReel({
      customerName: customerName.trim() || "Guest",
      handle: handle.trim() || "@threadaxe.fam",
      productTitle: product.title,
      productSlug: product.slug,
      priceInr: Math.round(product.pricePaise / 100),
      caption: caption.trim() || "Fit check in Threadaxe.",
      mediaUrl: previewUrl,
    });
    setCustomerName("");
    setHandle("");
    setCaption("");
    setShowUpload(false);
    setSubmittedNotice(true);
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--ta-ui-muted)]">
            Community Fit Checks
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Shop the Look
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSubmittedNotice(false);
              setShowUpload(true);
            }}
            className="flex items-center gap-1.5 bg-[var(--ta-ui-invert-bg)] px-4 py-2 text-xs font-medium text-[var(--ta-ui-invert-fg)] transition hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" />
            Post your reel
          </button>
          <button
            type="button"
            onClick={() => scrollByDir(-1)}
            className="flex h-8 w-8 items-center justify-center bg-[var(--ta-ui-surface)] text-[var(--ta-ui-fg)] transition hover:opacity-75"
            aria-label="Scroll reels left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDir(1)}
            className="flex h-8 w-8 items-center justify-center bg-[var(--ta-ui-surface)] text-[var(--ta-ui-fg)] transition hover:opacity-75"
            aria-label="Scroll reels right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {submittedNotice && (
        <div className="mb-6 bg-[var(--ta-ui-surface)] px-4 py-3 text-xs font-medium text-[#70C99C]">
          Reel submitted for review. It will appear here once approved.
        </div>
      )}

      <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-2">
        {approvedReels.map((reel) => {
          const isMuted = mutedMap[reel.id] ?? true;
          return (
            <div
              key={reel.id}
              className="group relative w-[240px] shrink-0 overflow-hidden bg-[#101010] sm:w-[270px]"
              style={{ aspectRatio: "9 / 15" }}
            >
              <Image
                src={reel.mediaUrl}
                alt={reel.productTitle}
                fill
                sizes="(max-width: 640px) 240px, 270px"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              <div className="absolute left-3 top-3 bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-white">
                {reel.handle}
              </div>

              <Link
                href={`/product/${reel.productSlug}`}
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black transition group-hover:scale-110"
                aria-label={`Shop ${reel.productTitle}`}
              >
                <Play className="ml-0.5 h-5 w-5 fill-black text-black" />
              </Link>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                <div>
                  <p className="line-clamp-1 text-xs text-zinc-300">{reel.caption}</p>
                  <Link
                    href={`/product/${reel.productSlug}`}
                    className="mt-0.5 block font-display text-sm font-semibold text-white hover:underline"
                  >
                    {reel.productTitle}
                  </Link>
                  <p className="text-xs font-medium text-white">
                    ₹{reel.priceInr.toLocaleString("en-IN")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setMutedMap((m) => ({ ...m, [reel.id]: !isMuted }))
                  }
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/70 text-white"
                  aria-label="Toggle reel audio"
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <form
            onSubmit={handleSubmitReel}
            className="w-full max-w-md space-y-4 bg-[var(--ta-ui-surface)] p-6 text-[var(--ta-ui-fg)] shadow-2xl"
          >
            <div className="flex items-center justify-between pb-2">
              <span className="font-display text-lg font-semibold">Submit Fit Check</span>
              <button
                type="button"
                onClick={() => setShowUpload(false)}
                className="p-1 text-[var(--ta-ui-muted)] hover:text-[var(--ta-ui-fg)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your name"
                className="border border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)] px-3 py-2.5 text-sm outline-none"
              />
              <input
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@instagram"
                className="border border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)] px-3 py-2.5 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ta-ui-muted)]">
                Piece worn
              </label>
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="mt-1 w-full border border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)] px-3 py-2.5 text-sm outline-none"
              >
                {MOCK_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <input
              required
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Fit note (e.g. Wearing M, heavyweight feel)"
              className="w-full border border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)] px-3 py-2.5 text-sm outline-none"
            />

            <label className="block cursor-pointer border border-dashed border-[var(--ta-ui-border)] p-3 text-center text-xs text-[var(--ta-ui-muted)] hover:text-[var(--ta-ui-fg)]">
              Upload fit photo or reel
              <input
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file && file.type.startsWith("image/")) {
                    setPreviewUrl(URL.createObjectURL(file));
                  }
                }}
              />
            </label>

            <button
              type="submit"
              className="w-full bg-[var(--ta-ui-invert-bg)] py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ta-ui-invert-fg)]"
            >
              Submit for review
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
