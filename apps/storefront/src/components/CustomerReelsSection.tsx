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
    <section className="mx-auto max-w-[1440px] border-b border-[#27272A] px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            THREADAXE // CUSTOMER FIT CHECKS
          </p>
          <h2 className="mt-1 font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
            SHOP THE LOOK
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSubmittedNotice(false);
              setShowUpload(true);
            }}
            className="flex items-center gap-1.5 border border-[#F3F0E9] bg-[#F3F0E9] px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#060708]"
          >
            <Plus className="h-3.5 w-3.5" />
            POST YOUR REEL
          </button>
          <button
            type="button"
            onClick={() => scrollByDir(-1)}
            className="border border-[#3F3F46] p-2 hover:border-[#F3F0E9]"
            aria-label="Scroll reels left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDir(1)}
            className="border border-[#3F3F46] p-2 hover:border-[#F3F0E9]"
            aria-label="Scroll reels right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {submittedNotice && (
        <div className="mb-5 border border-[#70C99C] bg-[#101010] px-4 py-3 font-mono text-xs uppercase text-[#70C99C]">
          REEL SUBMITTED // SENT TO ADMIN APPROVAL QUEUE (APPROVE IN ADMIN.THREADAXE.COM TO PUBLISH LIVE)
        </div>
      )}

      {/* 4-Column Vertical 9:16 Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2"
      >
        {approvedReels.map((reel) => {
          const isMuted = mutedMap[reel.id] ?? true;
          return (
            <div
              key={reel.id}
              className="group relative w-[240px] shrink-0 overflow-hidden border border-[#27272A] bg-[#101010] sm:w-[270px]"
              style={{ aspectRatio: "9 / 15" }}
            >
              <Image
                src={reel.mediaUrl}
                alt={reel.productTitle}
                fill
                sizes="(max-width: 640px) 240px, 270px"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Top Handle */}
              <div className="absolute left-3 top-3 bg-black/75 px-2 py-0.5 font-mono text-[10px] uppercase text-white">
                {reel.handle}
              </div>

              {/* Center Play Badge */}
              <Link
                href={`/product/${reel.productSlug}`}
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black transition group-hover:scale-110"
                aria-label={`Shop ${reel.productTitle}`}
              >
                <Play className="ml-0.5 h-5 w-5 fill-black text-black" />
              </Link>

              {/* Bottom Product + Mute */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
                <div>
                  <p className="text-[11px] text-[#D4D4D8] line-clamp-1">{reel.caption}</p>
                  <Link
                    href={`/product/${reel.productSlug}`}
                    className="mt-1 block font-display text-sm font-bold uppercase text-white hover:underline"
                  >
                    {reel.productTitle}
                  </Link>
                  <p className="font-mono text-xs font-semibold text-white">
                    Rs. {reel.priceInr.toLocaleString("en-IN")}.00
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
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit Customer Fit-Check Modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form
            onSubmit={handleSubmitReel}
            className="w-full max-w-md space-y-4 border border-[#F3F0E9] bg-[#060708] p-6 text-[#F3F0E9]"
          >
            <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em]">
                SUBMIT FIT CHECK REEL
              </span>
              <button
                type="button"
                onClick={() => setShowUpload(false)}
                className="border border-[#3F3F46] p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name"
                className="border border-[#3F3F46] bg-[#101010] px-3 py-2 font-mono text-xs text-[#F3F0E9]"
              />
              <input
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@instagram"
                className="border border-[#3F3F46] bg-[#101010] px-3 py-2 font-mono text-xs text-[#F3F0E9]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-[#A1A1AA]">
                PIECE WORN
              </label>
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="mt-1 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2 font-mono text-xs text-[#F3F0E9]"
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
              placeholder="Review / sizing note (e.g. Wearing M, super heavy)"
              className="w-full border border-[#3F3F46] bg-[#101010] px-3 py-2 font-mono text-xs text-[#F3F0E9]"
            />

            <label className="block cursor-pointer border border-dashed border-[#3F3F46] p-3 font-mono text-[11px] uppercase text-[#D4D4D8]">
              UPLOAD REEL / FIT PHOTO (PREVIEW ATTACHED)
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
              className="w-full bg-[#F3F0E9] py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#060708]"
            >
              SUBMIT FOR ADMIN APPROVAL
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
