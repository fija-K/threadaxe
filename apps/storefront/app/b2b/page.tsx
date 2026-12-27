"use client";

import { useState, type FormEvent } from "react";

export default function B2BBulkPage() {
  const [submitted, setSubmitted] = useState(false);
  const [brandName, setBrandName] = useState("");
  const [qty, setQty] = useState("50");
  const [garment, setGarment] = useState("260 GSM BOXY TEES");
  const [contact, setContact] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#27272A] pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          B2B // BULK CUSTOM ORDERS
        </p>
        <h1 className="mt-2 font-display text-3xl font-black uppercase sm:text-5xl">
          JEWAR MANUFACTURING &amp; DTF BULK
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
          MIN 20 PCS • COLLEGE FESTS, CREATOR MERCH &amp; STREETWEAR LABELS
        </p>
      </div>

      {submitted ? (
        <div className="mt-8 border border-[#F3F0E9] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#70C99C]">
            INQUIRY LOGGED // DEMO MODE
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold uppercase">
            QUOTE REQUEST RECEIVED FOR {brandName || "YOUR TEAM"}
          </h2>
          <p className="mt-2 font-mono text-xs text-[#D4D4D8]">
            {qty} PCS • {garment} • Contact: {contact}. Ahaitsham&apos;s Jewar ops team will
            respond once backend B2B webhook is connected.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4 border border-[#27272A] p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                BRAND / COLLEGE / TEAM NAME
              </label>
              <input
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="E.G. NOCTURNE COLLECTIVE"
                className="mt-2 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2.5 font-mono text-xs text-[#F3F0E9] outline-none focus:border-[#F3F0E9]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                QUANTITY (MIN 20 PCS)
              </label>
              <input
                required
                type="number"
                min={20}
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="mt-2 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2.5 font-mono text-xs text-[#F3F0E9] outline-none focus:border-[#F3F0E9]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                GARMENT SPEC
              </label>
              <select
                value={garment}
                onChange={(e) => setGarment(e.target.value)}
                className="mt-2 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2.5 font-mono text-xs text-[#F3F0E9] outline-none focus:border-[#F3F0E9]"
              >
                <option>260 GSM BOXY TEES</option>
                <option>380 GSM OVERSIZED HOODIES</option>
                <option>MIXED TEES + HOODIES + DTF STICKERS</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                WHATSAPP / EMAIL
              </label>
              <input
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="mt-2 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2.5 font-mono text-xs text-[#F3F0E9] outline-none focus:border-[#F3F0E9]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#F3F0E9] py-3.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#060708] transition hover:bg-white"
          >
            REQUEST B2B QUOTE [ ]
          </button>
        </form>
      )}
    </div>
  );
}
