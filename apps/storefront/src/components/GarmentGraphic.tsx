"use client";

import type { CybersigilId } from "@/src/lib/cybersigil-art";
import type { GarmentCategory } from "@/src/lib/catalog";

type SigilProps = {
  id: CybersigilId;
  chrome?: boolean;
  className?: string;
};

export function CybersigilSvg({ id, chrome = false, className = "w-24 h-24" }: SigilProps) {
  const stroke = chrome ? "#E5E7EB" : "#F3F0E9";
  switch (id) {
    case "thorn-wings":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M60 14L64 42L82 22L72 48L104 34L78 60L108 72L74 74L92 98L64 80L60 108L56 80L28 98L46 74L12 72L42 60L16 34L48 48L38 22L56 42L60 14Z"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="miter"
          />
          <path d="M60 28V94M34 56H86" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "void-spire":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M60 10L68 46L96 36L72 60L98 84L66 74L60 110L54 74L22 84L48 60L24 36L52 46L60 10Z"
            stroke={stroke}
            strokeWidth="2.2"
          />
          <circle cx="60" cy="60" r="10" stroke={stroke} strokeWidth="1.8" />
          <path d="M18 60H102" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case "cyber-arachnid":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M60 34L70 54L60 88L50 54L60 34ZM50 48L22 28L34 52M70 48L98 28L86 52M48 62L16 64L32 82M72 62L104 64L88 82M52 72L28 100M68 72L92 100"
            stroke={stroke}
            strokeWidth="2.2"
          />
        </svg>
      );
    case "chrome-sigil":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 44C40 24 80 24 96 44C78 52 78 68 96 76C80 96 40 96 24 76C42 68 42 52 24 44Z"
            stroke={stroke}
            strokeWidth="2.4"
          />
          <path d="M60 16V104M36 60H84" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case "razor-crown":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 82L28 32L46 62L60 22L74 62L92 32L104 82H16Z"
            stroke={stroke}
            strokeWidth="2.2"
          />
          <path d="M22 92H98" stroke={stroke} strokeWidth="2.2" />
        </svg>
      );
    case "axe-crest":
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M60 14V106M30 32C46 42 46 62 30 72L22 52L30 32ZM90 32C74 42 74 62 90 72L98 52L90 32Z"
            stroke={stroke}
            strokeWidth="2.3"
          />
        </svg>
      );
  }
}

type GarmentPreviewProps = {
  category: GarmentCategory;
  sigilId: CybersigilId;
  view: "front" | "back";
  tone?: "pitch" | "charcoal" | "washed";
  chrome?: boolean;
  placement?: "FRONT CHEST" | "OVERSIZED BACK" | "SLEEVE";
};

export function GarmentPreview({
  category,
  sigilId,
  view,
  tone = "pitch",
  chrome = false,
  placement,
}: GarmentPreviewProps) {
  const fill =
    tone === "charcoal" ? "#1E1E20" : tone === "washed" ? "#232325" : "#111113";
  const effectivePlacement =
    placement ?? (view === "back" ? "OVERSIZED BACK" : "FRONT CHEST");

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#2A2A2A] p-6">
      <svg viewBox="0 0 220 240" className="h-full w-full max-h-[240px]" aria-hidden="true">
        {category === "HOODIES" ? (
          <g>
            {/* Hood */}
            <path
              d="M78 36C82 14 138 14 142 36L146 52H74L78 36Z"
              fill={fill}
              stroke="#3F3F46"
              strokeWidth="1.5"
            />
            {/* Body + Drop Sleeves */}
            <path
              d="M74 52L26 76L14 132L44 142L56 102V214H164V102L176 142L206 132L194 76L146 52H74Z"
              fill={fill}
              stroke="#3F3F46"
              strokeWidth="1.5"
            />
            {/* Kangaroo pocket on front */}
            {view === "front" && (
              <path
                d="M74 156H146L154 196H66L74 156Z"
                fill="none"
                stroke="#323236"
                strokeWidth="1.2"
              />
            )}
          </g>
        ) : (
          <g>
            {/* Boxy Drop-Shoulder Tee */}
            <path
              d="M82 44C92 54 128 54 138 44L160 52L202 82L184 116L158 98V212H62V98L36 116L18 82L60 52L82 44Z"
              fill={fill}
              stroke="#3F3F46"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>

      {/* Cybersigil DTF Sticker Overlay */}
      <div
        className={`pointer-events-none absolute flex items-center justify-center ${
          effectivePlacement === "SLEEVE"
            ? "right-[22%] top-[36%] h-10 w-10"
            : effectivePlacement === "FRONT CHEST"
            ? "top-[34%] h-14 w-14"
            : "top-[32%] h-24 w-24"
        }`}
      >
        <CybersigilSvg id={sigilId} chrome={chrome} className="h-full w-full" />
      </div>

      {/* View telemetry tag */}
      <span className="absolute bottom-2 right-2 font-mono text-[10px] uppercase tracking-widest text-[#9CA3AF]">
        {view === "back" ? "BACK // DTF" : "FRONT // VIEW"}
      </span>
    </div>
  );
}
