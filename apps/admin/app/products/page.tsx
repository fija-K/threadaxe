"use client";

import { useEffect, useState, type FormEvent } from "react";
import { formatInrFromPaise } from "@threadaxe/ui";

type AdminProduct = {
  id: string;
  sku: string;
  title: string;
  category: "TEES" | "HOODIES";
  gsm: number;
  pricePaise: number;
  stickerFinish: "MATTE DTF" | "CHROME FOIL";
  status: "PUBLISHED" | "DRAFT";
};

const INITIAL_PRODUCTS: AdminProduct[] = [
  {
    id: "prod_01",
    sku: "01 // SIGIL BOXY TEE",
    title: "CYBERSIGIL TEE - 01",
    category: "TEES",
    gsm: 260,
    pricePaise: 89900,
    stickerFinish: "MATTE DTF",
    status: "PUBLISHED",
  },
  {
    id: "prod_02",
    sku: "02 // CYBER ARCH HOODIE",
    title: "BOX HOODIE - 02",
    category: "HOODIES",
    gsm: 380,
    pricePaise: 149900,
    stickerFinish: "MATTE DTF",
    status: "PUBLISHED",
  },
  {
    id: "prod_03",
    sku: "03 // SIGIL ZIP HOODIE",
    title: "SIGIL ZIP - 03",
    category: "HOODIES",
    gsm: 360,
    pricePaise: 169900,
    stickerFinish: "CHROME FOIL",
    status: "PUBLISHED",
  },
  {
    id: "prod_04",
    sku: "04 // HEAVY TEE - 04",
    title: "HEAVY TEE - 04",
    category: "TEES",
    gsm: 240,
    pricePaise: 79900,
    stickerFinish: "MATTE DTF",
    status: "PUBLISHED",
  },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_PRODUCTS);

  useEffect(() => {
    const saved = window.localStorage.getItem("threadaxe_admin_products");
    if (saved) {
      try {
        setProducts(JSON.parse(saved) as AdminProduct[]);
      } catch {
        // ignore invalid storage
      }
    }
  }, []);

  function updateProducts(updater: (prev: AdminProduct[]) => AdminProduct[]) {
    setProducts((prev) => {
      const next = updater(prev);
      window.localStorage.setItem("threadaxe_admin_products", JSON.stringify(next));
      return next;
    });
  }
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"TEES" | "HOODIES">("TEES");
  const [gsm, setGsm] = useState("260");
  const [priceInr, setPriceInr] = useState("999");
  const [stickerFinish, setStickerFinish] = useState<"MATTE DTF" | "CHROME FOIL">("MATTE DTF");

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    const nextNum = String(products.length + 1).padStart(2, "0");
    const newItem: AdminProduct = {
      id: `prod_${nextNum}`,
      sku: `${nextNum} // ${title.toUpperCase()}`,
      title: title.toUpperCase(),
      category,
      gsm: Number(gsm) || 260,
      pricePaise: (Number(priceInr) || 999) * 100,
      stickerFinish,
      status: "DRAFT",
    };
    updateProducts((prev) => [newItem, ...prev]);
    setTitle("");
    setShowForm(false);
  }

  function toggleStatus(id: string) {
    updateProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED" }
          : p
      )
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#27272A] pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            ADMIN // CATALOGUE MANAGER
          </p>
          <h1 className="mt-2 font-display text-3xl font-black uppercase">
            PRODUCTS &amp; CYBERSIGIL VARIANTS
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="bg-[#F3F0E9] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#060708]"
        >
          {showForm ? "CLOSE FORM" : "+ NEW PRODUCT"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="grid gap-4 border border-[#F3F0E9] p-5 sm:grid-cols-5">
          <div className="sm:col-span-2">
            <label className="block font-mono text-[10px] uppercase text-[#A1A1AA]">
              PRODUCT TITLE
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="E.G. VOID ARCH TEE - 05"
              className="mt-1.5 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2 font-mono text-xs text-[#F3F0E9]"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase text-[#A1A1AA]">
              CATEGORY
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as "TEES" | "HOODIES")}
              className="mt-1.5 w-full border border-[#3F3F46] bg-[#101010] px-3 py-2 font-mono text-xs text-[#F3F0E9]"
            >
              <option value="TEES">TEES</option>
              <option value="HOODIES">HOODIES</option>
            </select>
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase text-[#A1A1AA]">
              GSM / PRICE (₹)
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="number"
                value={gsm}
                onChange={(e) => setGsm(e.target.value)}
                className="w-1/2 border border-[#3F3F46] bg-[#101010] px-2 py-2 font-mono text-xs text-[#F3F0E9]"
              />
              <input
                type="number"
                value={priceInr}
                onChange={(e) => setPriceInr(e.target.value)}
                className="w-1/2 border border-[#3F3F46] bg-[#101010] px-2 py-2 font-mono text-xs text-[#F3F0E9]"
              />
            </div>
          </div>
          <div className="flex flex-col justify-end gap-2">
            <select
              value={stickerFinish}
              onChange={(e) => setStickerFinish(e.target.value as "MATTE DTF" | "CHROME FOIL")}
              className="border border-[#3F3F46] bg-[#101010] px-2 py-2 font-mono text-xs text-[#F3F0E9]"
            >
              <option value="MATTE DTF">MATTE DTF</option>
              <option value="CHROME FOIL">CHROME FOIL</option>
            </select>
            <button
              type="submit"
              className="bg-[#F3F0E9] py-2 font-mono text-xs font-bold uppercase text-[#060708]"
            >
              SAVE DRAFT
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto border border-[#27272A]">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-[#27272A] bg-[#101010] text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            <tr>
              <th className="p-3">SKU</th>
              <th className="p-3">TITLE</th>
              <th className="p-3">CATEGORY</th>
              <th className="p-3">GSM</th>
              <th className="p-3">DTF FINISH</th>
              <th className="p-3">PRICE</th>
              <th className="p-3">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#27272A]">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-[#101010]">
                <td className="p-3 text-[#A1A1AA]">{p.sku}</td>
                <td className="p-3 font-bold text-[#F3F0E9]">{p.title}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">{p.gsm} GSM</td>
                <td className="p-3">{p.stickerFinish}</td>
                <td className="p-3">{formatInrFromPaise(p.pricePaise)}</td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => toggleStatus(p.id)}
                    className={`border px-2 py-1 text-[10px] uppercase ${
                      p.status === "PUBLISHED"
                        ? "border-[#70C99C] text-[#70C99C]"
                        : "border-[#E8BD68] text-[#E8BD68]"
                    }`}
                  >
                    {p.status}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
