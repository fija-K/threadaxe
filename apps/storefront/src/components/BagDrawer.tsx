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
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
      <div className="flex h-full w-full max-w-md flex-col bg-[var(--ta-ui-bg)] text-[var(--ta-ui-fg)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--ta-ui-border)] px-5 py-4">
          <span className="font-display text-base font-semibold">
            Bag ({totalQty})
          </span>
          <button
            type="button"
            onClick={() => {
              setOrderPlacedId(null);
              closeBag();
            }}
            className="p-1 text-[var(--ta-ui-muted)] hover:text-[var(--ta-ui-fg)]"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {orderPlacedId ? (
            <div className="bg-[var(--ta-ui-surface)] p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-[#70C99C]">
                Order Confirmed
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Order {orderPlacedId}
              </h3>
              <p className="mt-2 text-sm text-[var(--ta-ui-muted)]">
                Your order summary has been saved locally.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="bg-[var(--ta-ui-surface)] p-8 text-center">
              <p className="text-sm font-medium">Your bag is empty</p>
              <p className="mt-2 text-xs text-[var(--ta-ui-muted)]">
                Add 2+ pieces for 10% bundle savings, or 3+ for 15% off.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-start justify-between gap-3 bg-[var(--ta-ui-surface)] p-4"
                >
                  <div>
                    <p className="text-xs text-[var(--ta-ui-muted)]">Size {item.size}</p>
                    <p className="mt-0.5 font-display text-sm font-semibold">{item.title}</p>
                    {item.customDetails && (
                      <p className="mt-1 text-xs text-[var(--ta-ui-muted)]">
                        {item.customDetails}
                      </p>
                    )}
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, -1)}
                        className="h-7 w-7 border border-[var(--ta-ui-border)] text-xs"
                      >
                        -
                      </button>
                      <span className="text-xs font-medium">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, 1)}
                        className="h-7 w-7 border border-[var(--ta-ui-border)] text-xs"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="ml-2 text-xs text-[var(--ta-ui-muted)] underline hover:text-[var(--ta-ui-fg)]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <span className="text-sm font-medium">
                    {formatInrFromPaise(item.unitPricePaise * item.qty)}
                  </span>
                </div>
              ))}

              <div className="bg-[var(--ta-ui-surface)] p-4">
                <label className="block text-xs font-medium text-[var(--ta-ui-muted)]">
                  Promo code (try THREAD10)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="THREAD10"
                    className="flex-1 border border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)] px-3 py-2 text-xs uppercase outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setCouponCode(couponInput)}
                    className="bg-[var(--ta-ui-invert-bg)] px-4 py-2 text-xs font-medium text-[var(--ta-ui-invert-fg)]"
                  >
                    Apply
                  </button>
                </div>

                <label className="mt-3 flex cursor-pointer items-center justify-between pt-3 text-xs">
                  <span>Prepaid UPI bonus (-5% off)</span>
                  <input
                    type="checkbox"
                    checked={prepaidSelected}
                    onChange={(e) => setPrepaidSelected(e.target.checked)}
                    className="h-4 w-4 accent-[var(--ta-ui-fg)]"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[var(--ta-ui-border)] p-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[var(--ta-ui-muted)]">
                <span>Subtotal</span>
                <span>{formatInrFromPaise(subtotalPaise)}</span>
              </div>
              {bundleDiscountPaise > 0 && (
                <div className="flex justify-between text-[#70C99C]">
                  <span>Bundle discount</span>
                  <span>-{formatInrFromPaise(bundleDiscountPaise)}</span>
                </div>
              )}
              {couponDiscountPaise > 0 && (
                <div className="flex justify-between text-[#70C99C]">
                  <span>Promo ({couponCode})</span>
                  <span>-{formatInrFromPaise(couponDiscountPaise)}</span>
                </div>
              )}
              {prepaidDiscountPaise > 0 && (
                <div className="flex justify-between text-[#70C99C]">
                  <span>Prepaid bonus (5%)</span>
                  <span>-{formatInrFromPaise(prepaidDiscountPaise)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 text-sm font-semibold">
                <span>Total</span>
                <span>{formatInrFromPaise(totalPaise)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full bg-[var(--ta-ui-invert-bg)] py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--ta-ui-invert-fg)]"
            >
              Checkout &middot; {formatInrFromPaise(totalPaise)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
