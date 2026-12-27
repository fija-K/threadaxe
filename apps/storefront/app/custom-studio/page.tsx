"use client";

import { useState } from "react";
import { formatInrFromPaise } from "@threadaxe/ui";
import {
  CYBERSIGIL_DESIGNS,
  type CybersigilId,
} from "@/src/lib/cybersigil-art";
import { CybersigilSvg, GarmentPreview } from "@/src/components/GarmentGraphic";
import type { GarmentSize } from "@/src/lib/catalog";
import { useBagStore } from "@/src/store/bag-store";

type BaseOption = "THREADAXE TEE" | "THREADAXE HOODIE" | "OWN CLOTHES";
type Placement = "FRONT CHEST" | "OVERSIZED BACK" | "SLEEVE";
type Finish = "MATTE DTF" | "CHROME FOIL";

const BASE_PRICE_PAISE: Record<BaseOption, number> = {
  "THREADAXE TEE": 99900,
  "THREADAXE HOODIE": 159900,
  "OWN CLOTHES": 34900,
};

export default function CustomStudioPage() {
  const [base, setBase] = useState<BaseOption>("THREADAXE TEE");
  const [sigilId, setSigilId] = useState<CybersigilId>("thorn-wings");
  const [placement, setPlacement] = useState<Placement>("OVERSIZED BACK");
  const [finish, setFinish] = useState<Finish>("MATTE DTF");
  const [size, setSize] = useState<GarmentSize>("M");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const addItem = useBagStore((s) => s.addItem);

  const pricePaise = BASE_PRICE_PAISE[base] + (finish === "CHROME FOIL" ? 15000 : 0);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 pb-24 sm:px-6">
      <div className="border-b border-[#27272A] pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          THREADAXE // CUSTOM PRINT LAB
        </p>
        <h1 className="mt-2 font-display text-3xl font-black uppercase sm:text-5xl">
          CYBERSIGIL STICKER STUDIO
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
          PICK A THREADAXE BLANK OR SEND YOUR OWN GARMENT • PRESSED IN OUR JEWAR UNIT
        </p>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-12">
        {/* Left: Garment Preview inside [ ] Alignment Guides */}
        <div className="md:col-span-6">
          <div className="relative aspect-[4/5] w-full border border-[#27272A] bg-[#2A2A2A]">
            <span className="pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 border-l border-t border-[#F3F0E9]" />
            <span className="pointer-events-none absolute right-3 top-3 z-10 h-5 w-5 border-r border-t border-[#F3F0E9]" />
            <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-5 w-5 border-b border-l border-[#F3F0E9]" />
            <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 border-b border-r border-[#F3F0E9]" />

            <GarmentPreview
              category={base === "THREADAXE HOODIE" ? "HOODIES" : "TEES"}
              sigilId={sigilId}
              view={placement === "OVERSIZED BACK" ? "back" : "front"}
              chrome={finish === "CHROME FOIL"}
              placement={placement}
            />

            <div className="absolute left-4 top-4 bg-[#060708]/85 px-2.5 py-1 font-mono text-[10px] uppercase text-[#F3F0E9]">
              {base} // {placement} // {finish}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {(["FRONT CHEST", "OVERSIZED BACK", "SLEEVE"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlacement(p)}
                className={`border py-2 font-mono text-[10px] uppercase tracking-wider ${
                  placement === p
                    ? "border-[#F3F0E9] bg-[#F3F0E9] font-bold text-[#060708]"
                    : "border-[#27272A] text-[#A1A1AA]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Step-by-Step Controls */}
        <div className="space-y-6 md:col-span-6">
          {/* 01 Base */}
          <div className="border border-[#27272A] p-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em]">
              01 // SELECT BASE GARMENT
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(["THREADAXE TEE", "THREADAXE HOODIE", "OWN CLOTHES"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBase(opt)}
                  className={`border p-2.5 text-left font-mono text-[10px] uppercase ${
                    base === opt
                      ? "border-[#F3F0E9] bg-[#F3F0E9] font-bold text-[#060708]"
                      : "border-[#3F3F46] text-[#F3F0E9]"
                  }`}
                >
                  <div>{opt}</div>
                  <div className="mt-1 opacity-75">
                    {formatInrFromPaise(BASE_PRICE_PAISE[opt])}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 02 Cybersigil Pack */}
          <div className="border border-[#27272A] p-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em]">
              02 // PICK Y2K CYBERSIGIL STICKER
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {CYBERSIGIL_DESIGNS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setSigilId(d.id);
                    setUploadedFileName(null);
                  }}
                  className={`flex flex-col items-center border p-3 ${
                    sigilId === d.id && !uploadedFileName
                      ? "border-[#F3F0E9] bg-[#18181B]"
                      : "border-[#27272A] bg-[#060708] hover:border-[#52525B]"
                  }`}
                >
                  <CybersigilSvg id={d.id} className="h-12 w-12" />
                  <span className="mt-2 font-mono text-[9px] uppercase text-[#D4D4D8]">
                    {d.code}
                  </span>
                </button>
              ))}
            </div>

            <label className="mt-3 flex cursor-pointer items-center justify-between border border-dashed border-[#3F3F46] px-3 py-2.5 font-mono text-[11px] uppercase text-[#D4D4D8] hover:border-[#F3F0E9]">
              <span>
                {uploadedFileName
                  ? `UPLOADED: ${uploadedFileName}`
                  : "OR UPLOAD CUSTOM PNG / SVG (300 DPI)"}
              </span>
              <input
                type="file"
                accept=".png,.svg,.jpg,.jpeg"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setUploadedFileName(file.name);
                }}
              />
            </label>
          </div>

          {/* 03 Finish & Size */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border border-[#27272A] p-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em]">03 // STICKER FINISH</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(["MATTE DTF", "CHROME FOIL"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    className={`border py-2 font-mono text-[10px] uppercase ${
                      finish === f
                        ? "border-[#F3F0E9] bg-[#F3F0E9] font-bold text-[#060708]"
                        : "border-[#3F3F46] text-[#F3F0E9]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-[#27272A] p-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em]">04 // GARMENT SIZE</p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {(["S", "M", "L", "XL"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`border py-2 font-mono text-xs font-bold ${
                      size === sz
                        ? "border-[#F3F0E9] bg-[#F3F0E9] text-[#060708]"
                        : "border-[#3F3F46] text-[#F3F0E9]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              addItem({
                key: `custom_${base}_${sigilId}_${placement}_${finish}_${size}`,
                productId: "custom_print",
                slug: "custom-studio",
                title: `CUSTOM ${base}`,
                sku: `CUSTOM // ${uploadedFileName ?? sigilId.toUpperCase()}`,
                size,
                unitPricePaise: pricePaise,
                isCustomPrint: true,
                customDetails: `${placement} • ${finish}${
                  uploadedFileName ? ` • ART: ${uploadedFileName}` : ""
                }`,
              })
            }
            className="w-full bg-[#F3F0E9] py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#060708] transition hover:bg-white"
          >
            ADD CUSTOM ORDER [ ] — {formatInrFromPaise(pricePaise)}
          </button>
        </div>
      </div>
    </div>
  );
}
