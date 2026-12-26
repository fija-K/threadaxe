"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useBagStore } from "@/src/store/bag-store";
import { ThemeToggleButton, useTheme } from "@/src/components/ThemeProvider";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { items, openBag } = useBagStore();
  const { theme } = useTheme();
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#060708]">
      {/* Announcement Ticker (Mobile + Desktop) */}
      <div className="border-b border-[#27272A] bg-[#F3F0E9] px-3 py-1.5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#060708]">
        USE CODE: THREAD10 // EXTRA 5% OFF PREPAID // FREE SHIPPING ABOVE ₹1,499
      </div>

      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
        {/* Left: Mobile Menu Button + Desktop Brand */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center border border-[#27272A] text-[#F3F0E9] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <Link href="/" className="flex items-center gap-3">
            <img
              src={
                theme === "light"
                  ? "/brand/logos/threadaxe-wordmark-black.svg"
                  : "/brand/logos/threadaxe-wordmark-white.svg"
              }
              alt="ThreadAxe"
              className="h-5 w-auto"
            />
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] sm:inline">
              // 01
            </span>
          </Link>
        </div>

        {/* Right: Desktop Nav + Bag Trigger */}
        <nav className="flex items-center gap-6">
          <div className="hidden items-center gap-6 font-mono text-xs uppercase tracking-[0.16em] text-[#D4D4D8] md:flex">
            <Link href="/shop" className="transition hover:text-[#F3F0E9]">
              SHOP
            </Link>
            <Link href="/reels" className="transition hover:text-[#F3F0E9]">
              REELS
            </Link>
            <Link href="/custom-studio" className="transition hover:text-[#F3F0E9]">
              CUSTOM STICKER STUDIO
            </Link>
            <Link href="/b2b" className="transition hover:text-[#F3F0E9]">
              B2B BULK
            </Link>
          </div>

          <ThemeToggleButton />

          <button
            type="button"
            onClick={openBag}
            className="border border-[#F3F0E9] bg-[#060708] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F0E9] transition hover:bg-[#F3F0E9] hover:text-[#060708]"
          >
            BAG [{totalCount}]
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#27272A] bg-[#060708] px-4 py-4 md:hidden">
          <div className="flex flex-col divide-y divide-[#27272A] font-mono text-xs uppercase tracking-[0.18em]">
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-[#F3F0E9]"
            >
              01 // SHOP ALL (UNISEX)
            </Link>
            <Link
              href="/shop?gender=WOMEN"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-[#D4D4D8]"
            >
              02 // WOMEN FIT
            </Link>
            <Link
              href="/shop?gender=MEN"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-[#D4D4D8]"
            >
              03 // MEN FIT
            </Link>
            <Link
              href="/reels"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-[#F3F0E9]"
            >
              04 // PRODUCT REELS
            </Link>
            <Link
              href="/custom-studio"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-[#F3F0E9]"
            >
              05 // CUSTOM CYBERSIGIL STUDIO
            </Link>
            <Link
              href="/b2b"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-[#D4D4D8]"
            >
              06 // B2B BULK ORDERS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
