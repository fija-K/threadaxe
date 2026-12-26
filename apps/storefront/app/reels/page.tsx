import { ProductReelsTheater } from "@/src/components/ProductReelsTheater";

export default function ReelsPage() {
  return (
    <div className="min-h-screen bg-[#060708] pb-16">
      <div className="mx-auto max-w-[1440px] border-b border-[#27272A] px-4 py-8 sm:px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          THREADAXE // TACTICAL MEDIA HUB
        </p>
        <h1 className="mt-2 font-display text-3xl font-black uppercase sm:text-5xl">
          PRODUCT REELS
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
          INSPECT UNISEX FITS &amp; Y2K CYBERSIGIL PRINTS IN MOTION — EQUIP DIRECTLY FROM REELS
        </p>
      </div>
      <ProductReelsTheater />
    </div>
  );
}
