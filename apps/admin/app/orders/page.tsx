"use client";

import { useEffect, useState } from "react";

type QueueOrder = {
  id: string;
  customer: string;
  type: "D2C" | "CUSTOM_OWN_GARMENT" | "B2B_BULK";
  summary: string;
  amount: string;
  status: "PENDING" | "PRESSED" | "SHIPPED";
};

const INITIAL_ORDERS: QueueOrder[] = [
  {
    id: "TA-409211",
    customer: "Aarav S. (Delhi)",
    type: "D2C",
    summary: "BOX HOODIE - 02 (M) • PREPAID UPI",
    amount: "₹1,424",
    status: "PRESSED",
  },
  {
    id: "TA-409212",
    customer: "Riya M. (Noida)",
    type: "CUSTOM_OWN_GARMENT",
    summary: "OWN CLOTHES • THORN WINGS BACK (MATTE DTF)",
    amount: "₹349",
    status: "PENDING",
  },
  {
    id: "B2B-104",
    customer: "Nocturne Fest Team",
    type: "B2B_BULK",
    summary: "50 PCS • 260 GSM BOXY TEES + CYBERSIGIL",
    amount: "QUOTE",
    status: "PENDING",
  },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<QueueOrder[]>(INITIAL_ORDERS);

  useEffect(() => {
    const saved = window.localStorage.getItem("threadaxe_admin_orders");
    if (saved) {
      try {
        setOrders(JSON.parse(saved) as QueueOrder[]);
      } catch {
        // ignore invalid storage
      }
    }
  }, []);

  function cycleStatus(id: string) {
    setOrders((prev) => {
      const nextList = prev.map((o) => {
        if (o.id !== id) return o;
        const next: QueueOrder["status"] =
          o.status === "PENDING" ? "PRESSED" : o.status === "PRESSED" ? "SHIPPED" : "PENDING";
        return { ...o, status: next };
      });
      window.localStorage.setItem("threadaxe_admin_orders", JSON.stringify(nextList));
      return nextList;
    });
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[#27272A] pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          ADMIN // JEWAR FULFILLMENT &amp; DTF QUEUE
        </p>
        <h1 className="mt-2 font-display text-3xl font-black uppercase">
          ORDERS, CUSTOM PRINTS &amp; B2B
        </h1>
      </div>

      <div className="overflow-x-auto border border-[#27272A]">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-[#27272A] bg-[#101010] text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            <tr>
              <th className="p-3">ORDER ID</th>
              <th className="p-3">CUSTOMER</th>
              <th className="p-3">CHANNEL</th>
              <th className="p-3">DETAILS</th>
              <th className="p-3">TOTAL</th>
              <th className="p-3">STAGE (CLICK TO ADVANCE)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#27272A]">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-[#101010]">
                <td className="p-3 font-bold text-[#F3F0E9]">{o.id}</td>
                <td className="p-3">{o.customer}</td>
                <td className="p-3 text-[#A1A1AA]">{o.type}</td>
                <td className="p-3">{o.summary}</td>
                <td className="p-3">{o.amount}</td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => cycleStatus(o.id)}
                    className="border border-[#F3F0E9] px-2.5 py-1 text-[10px] uppercase hover:bg-[#F3F0E9] hover:text-[#060708]"
                  >
                    {o.status}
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
