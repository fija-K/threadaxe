import Link from "next/link";

const METRICS = [
  { label: "GROSS SALES (DEMO)", value: "₹48,920", note: "PRE-API FIXTURE" },
  { label: "PUBLISHED SKUS", value: "04", note: "TEES & HOODIES" },
  { label: "CUSTOM DTF QUEUE", value: "07", note: "JEWAR HEAT-PRESS" },
  { label: "B2B INQUIRIES", value: "03", note: "MIN 20 PCS" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#27272A] pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            ADMIN.THREADAXE.COM // OPERATIONS
          </p>
          <h1 className="mt-2 font-display text-3xl font-black uppercase sm:text-4xl">
            CENTRAL CONTROL
          </h1>
        </div>
        <div className="flex gap-3">
          <Link
            href="/products"
            className="bg-[#F3F0E9] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#060708]"
          >
            + ADD PRODUCT
          </Link>
          <Link
            href="/orders"
            className="border border-[#3F3F46] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F0E9] hover:border-[#F3F0E9]"
          >
            VIEW DTF QUEUE
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 border border-[#27272A] md:grid-cols-4">
        {METRICS.map((m, idx) => (
          <div
            key={m.label}
            className={`p-5 ${
              idx < METRICS.length - 1 ? "border-b border-[#27272A] md:border-b-0 md:border-r" : ""
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
              {m.label}
            </p>
            <p className="mt-2 font-display text-3xl font-black">{m.value}</p>
            <p className="mt-1 font-mono text-[10px] uppercase text-[#71717A]">{m.note}</p>
          </div>
        ))}
      </div>

      {/* Architecture & Integration Status */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="border border-[#27272A] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em]">
            01 // STOREFRONT SYNC STATUS
          </p>
          <p className="mt-2 text-sm text-[#D4D4D8]">
            Products added in the Products console will publish directly to{" "}
            <span className="font-mono text-[#F3F0E9]">threadaxe.com</span> once Ahaitsham
            connects <span className="font-mono text-[#F3F0E9]">/api/v1/admin/products</span>.
          </p>
        </div>

        <div className="border border-[#27272A] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em]">
            02 // JEWAR DTF &amp; COUPON RULES
          </p>
          <p className="mt-2 text-sm text-[#D4D4D8]">
            Active promo rule: <span className="font-mono text-[#F3F0E9]">THREAD10</span> (10%
            off) + <span className="font-mono text-[#F3F0E9]">PREPAID UPI</span> (5% off) +{" "}
            <span className="font-mono text-[#F3F0E9]">BUNDLE 2+/3+</span> (10–15% off).
          </p>
        </div>
      </div>
    </div>
  );
}
