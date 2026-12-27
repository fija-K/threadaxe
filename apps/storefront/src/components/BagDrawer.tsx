"use client";

import { useState } from "react";
import { X } from "lucide-react";
import {
  calculateBundleDiscountPaise,
  formatInrFromPaise,
} from "@threadaxe/ui";
import { useBagStore } from "@/src/store/bag-store";

export function BagDrawer() {
  const {
    items,
    isOpen,
    couponCode,
    prepaidSelected,
    closeBag,
    updateQty,
    removeItem,
    setCouponCode,
    setPrepaidSelected,
    clearBag,
  } = useBagStore();

  const [couponInput, setCouponInput] = useState(couponCode);
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotalPaise = items.reduce((sum, i) => sum + i.unitPricePaise * i.qty, 0);
  const bundleDiscountPaise = calculateBundleDiscountPaise(totalQty, subtotalPaise);
  const couponDiscountPaise =
    couponCode === "THREAD10" ? Math.round((subtotalPaise - bundleDiscountPaise) * 0.1) : 0;
  const afterPromo = subtotalPaise - bundleDiscountPaise - couponDiscountPaise;
  const prepaidDiscountPaise = prepaidSelected ? Math.round(afterPromo * 0.05) : 0;
  const totalPaise = Math.max(0, afterPromo - prepaidDiscountPaise);

  function handleCheckout() {
    const id = `TA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlacedId(id);
    clearBag();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75">
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#27272A] bg-[#060708] text-[#F3F0E9]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#27272A] px-5 py-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em]">
            BAG // [{totalQty} ITEMS]
          </span>
          <button
            type="button"
            onClick={() => {
              setOrderPlacedId(null);
              closeBag();
            }}
            className="border border-[#27272A] p-1.5 hover:border-[#F3F0E9]"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {orderPlacedId ? (
            <div className="border border-[#F3F0E9] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                MOCK ORDER CONFIRMED // PRE-API
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase">
                ORDER {orderPlacedId}
              </h3>
              <p className="mt-2 font-mono text-xs text-[#D4D4D8]">
                Demo checkout recorded locally. Live Razorpay &amp; Shiprocket integration connects
                once Ahaitsham ships /api/v1/checkout.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="border border-[#27272A] p-6 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
                YOUR BAG IS EMPTY
              </p>
              <p className="mt-2 text-xs text-[#71717A]">
                Add 2+ pieces for 10% Bundle Off, or 3+ pieces for 15% Off.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-start justify-between gap-3 border border-[#27272A] p-3"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      {item.sku} • SIZE {item.size}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold uppercase">{item.title}</p>
                    {item.customDetails && (
                      <p className="mt-1 font-mono text-[10px] text-[#D4D4D8]">
                        {item.customDetails}
                      </p>
                    )}
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, -1)}
                        className="h-6 w-6 border border-[#3F3F46] font-mono text-xs hover:border-[#F3F0E9]"
                      >
                        -
                      </button>
                      <span className="font-mono text-xs">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, 1)}
                        className="h-6 w-6 border border-[#3F3F46] font-mono text-xs hover:border-[#F3F0E9]"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="ml-2 font-mono text-[10px] uppercase text-[#71717A] underline hover:text-[#F3F0E9]"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold">
                    {formatInrFromPaise(item.unitPricePaise * item.qty)}
                  </span>
                </div>
              ))}

              {/* Coupon & Prepaid Toggle */}
              <div className="border border-[#27272A] p-3">
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  COUPON CODE (TRY: THREAD10)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="THREAD10"
                    className="flex-1 border border-[#3F3F46] bg-[#101010] px-3 py-1.5 font-mono text-xs uppercase text-[#F3F0E9] outline-none focus:border-[#F3F0E9]"
                  />
                  <button
                    type="button"
                    onClick={() => setCouponCode(couponInput)}
                    className="border border-[#F3F0E9] px-3 py-1.5 font-mono text-xs uppercase hover:bg-[#F3F0E9] hover:text-[#060708]"
                  >
                    APPLY
                  </button>
                </div>

                <label className="mt-3 flex cursor-pointer items-center justify-between border-t border-[#27272A] pt-3 font-mono text-[11px] uppercase">
                  <span>PREPAID UPI BONUS (-5% OFF)</span>
                  <input
                    type="checkbox"
                    checked={prepaidSelected}
                    onChange={(e) => setPrepaidSelected(e.target.checked)}
                    className="h-4 w-4 accent-[#F3F0E9]"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Summary Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#27272A] p-5">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#A1A1AA]">
                <span>SUBTOTAL</span>
                <span>{formatInrFromPaise(subtotalPaise)}</span>
              </div>
              {bundleDiscountPaise > 0 && (
                <div className="flex justify-between text-[#70C99C]">
                  <span>BUNDLE DISCOUNT</span>
                  <span>-{formatInrFromPaise(bundleDiscountPaise)}</span>
                </div>
              )}
              {couponDiscountPaise > 0 && (
                <div className="flex justify-between text-[#70C99C]">
                  <span>COUPON ({couponCode})</span>
                  <span>-{formatInrFromPaise(couponDiscountPaise)}</span>
                </div>
              )}
              {prepaidDiscountPaise > 0 && (
                <div className="flex justify-between text-[#70C99C]">
                  <span>PREPAID BONUS (5%)</span>
                  <span>-{formatInrFromPaise(prepaidDiscountPaise)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#27272A] pt-2 text-sm font-bold text-[#F3F0E9]">
                <span>TOTAL</span>
                <span>{formatInrFromPaise(totalPaise)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full bg-[#F3F0E9] py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#060708] transition hover:bg-white"
            >
              PROCEED TO PAY [{formatInrFromPaise(totalPaise)}]
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
