"use client";

import { useEffect, useState } from "react";

type AdminCustomerReel = {
  id: string;
  customerName: string;
  handle: string;
  productTitle: string;
  caption: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  submittedAt: string;
};

const INITIAL_QUEUE: AdminCustomerReel[] = [
  {
    id: "creel_05",
    customerName: "Ishaan V.",
    handle: "@ishaan.drip",
    productTitle: "Chrome Tiger Distressed Knit",
    caption: "Boxy fit is crazy good, frayed hem sits clean.",
    status: "PENDING",
    submittedAt: "2026-12-28",
  },
  {
    id: "creel_06",
    customerName: "Ananya P.",
    handle: "@ananya.goth",
    productTitle: "X-Ray Skeleton Mesh Dress",
    caption: "Wore this to the gig last night, 10/10.",
    status: "PENDING",
    submittedAt: "2026-12-28",
  },
  {
    id: "creel_01",
    customerName: "Aarav K.",
    handle: "@aarav.fits",
    productTitle: "Chrome Tiger Distressed Knit",
    caption: "Frayed hem hits right at the waist. Wearing L.",
    status: "APPROVED",
    submittedAt: "2026-12-27",
  },
];

export default function AdminReelsApprovalPage() {
  const [queue, setQueue] = useState<AdminCustomerReel[]>(INITIAL_QUEUE);

  useEffect(() => {
    const saved = window.localStorage.getItem("threadaxe_admin_reels");
    if (saved) {
      try {
        setQueue(JSON.parse(saved) as AdminCustomerReel[]);
      } catch {
        // ignore invalid storage
      }
    }
  }, []);

  function updateStatus(id: string, status: AdminCustomerReel["status"]) {
    setQueue((prev) => {
      const next = prev.map((r) => (r.id === id ? { ...r, status } : r));
      window.localStorage.setItem("threadaxe_admin_reels", JSON.stringify(next));
      return next;
    });
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[#27272A] pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          ADMIN // OFF DUTY STYLE MODERATION
        </p>
        <h1 className="mt-2 font-display text-3xl font-black uppercase">
          CUSTOMER FIT-CHECK REELS APPROVAL
        </h1>
        <p className="mt-2 font-mono text-xs text-[#A1A1AA]">
          Approve customer review reels before they publish to the Storefront &quot;Shop the Look&quot; carousel.
        </p>
      </div>

      <div className="overflow-x-auto border border-[#27272A]">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-[#27272A] bg-[#101010] text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            <tr>
              <th className="p-3">CUSTOMER</th>
              <th className="p-3">PRODUCT</th>
              <th className="p-3">CAPTION</th>
              <th className="p-3">STATUS</th>
              <th className="p-3">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#27272A]">
            {queue.map((r) => (
              <tr key={r.id} className="hover:bg-[#101010]">
                <td className="p-3">
                  <div className="font-bold text-[#F3F0E9]">{r.customerName}</div>
                  <div className="text-[10px] text-[#A1A1AA]">{r.handle}</div>
                </td>
                <td className="p-3">{r.productTitle}</td>
                <td className="p-3 text-[#D4D4D8]">{r.caption}</td>
                <td className="p-3">
                  <span
                    className={`border px-2 py-1 text-[10px] uppercase ${
                      r.status === "APPROVED"
                        ? "border-[#70C99C] text-[#70C99C]"
                        : r.status === "REJECTED"
                        ? "border-[#FF9299] text-[#FF9299]"
                        : "border-[#E8BD68] text-[#E8BD68]"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateStatus(r.id, "APPROVED")}
                      className="border border-[#70C99C] px-2.5 py-1 text-[10px] uppercase text-[#70C99C] hover:bg-[#70C99C] hover:text-[#060708]"
                    >
                      APPROVE
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(r.id, "REJECTED")}
                      className="border border-[#FF9299] px-2.5 py-1 text-[10px] uppercase text-[#FF9299] hover:bg-[#FF9299] hover:text-[#060708]"
                    >
                      REJECT
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
