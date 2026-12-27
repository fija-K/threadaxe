"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Menu, User, X } from "lucide-react";
import { useBagStore } from "@/src/store/bag-store";
import { useCommunityStore } from "@/src/store/community-store";
import { ThemeToggleButton, useTheme } from "@/src/components/ThemeProvider";
import { SignInModal } from "@/src/components/SignInModal";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(2 * 3600 + 54 * 60 + 13);

  const { items, wishlistIds, openBag } = useBagStore();
  const user = useCommunityStore((s) => s.user);
  const { theme } = useTheme();
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
  const wishlistCount = wishlistIds.length;

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#060708]">
        {/* Dolls Kill–Style Live Countdown + Promo Ticker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] bg-[#F3F0E9] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#060708] sm:px-4 sm:text-[10px] sm:tracking-[0.18em]">
          <span>ENDS IN 00:{hrs}:{mins}:{secs}</span>
          <span className="hidden sm:inline">
            EXTRA 20% OFF W/ CODE: THREAD10 // PREPAID +5% OFF
          </span>
          <span>50% | 40% | 30% OFF</span>
        </div>

        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6">
          {/* Left: Mobile Menu Button + Brand */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#27272A] text-[#F3F0E9] md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <Link href="/" className="flex shrink-0 items-center gap-3">
              <img
                src={
                  theme === "light"
                    ? "/brand/logos/threadaxe-wordmark-black.svg"
                    : "/brand/logos/threadaxe-wordmark-white.svg"
                }
                alt="ThreadAxe"
                className="h-4 w-auto sm:h-5"
              />
            </Link>

            <div className="hidden items-center gap-5 pl-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D4D8] lg:flex">
              <Link href="/men" className="font-bold text-[#F3F0E9] hover:underline">
                MEN
              </Link>
              <Link href="/women" className="font-bold text-[#F3F0E9] hover:underline">
                WOMEN
              </Link>
              <span className="text-[#3F3F46]">|</span>
              <Link href="/most-wanted" className="hover:text-[#F3F0E9]">
                MOST WANTED
              </Link>
              <Link href="/reels" className="hover:text-[#F3F0E9]">
                REELS
              </Link>
            </div>
          </div>

          {/* Right: Wishlist, Sign In, Theme, Bag */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/wishlist"
              className="flex items-center gap-1 border border-[#3F3F46] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3F0E9] hover:border-[#F3F0E9]"
              aria-label="Wishlist"
            >
              <Heart className={`h-3.5 w-3.5 ${wishlistCount > 0 ? "fill-[#E86870] text-[#E86870]" : ""}`} />
              {wishlistCount > 0 && <span>[{wishlistCount}]</span>}
            </Link>
            <button
              type="button"
              onClick={() => setSignInOpen(true)}
              className="flex items-center gap-1.5 border border-[#3F3F46] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3F0E9] hover:border-[#F3F0E9]"
            >
              <User className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{user ? user.name : "SIGN IN"}</span>
            </button>

            <ThemeToggleButton />

            <button
              type="button"
              onClick={openBag}
              className="border border-[#F3F0E9] bg-[#060708] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F0E9] transition hover:bg-[#F3F0E9] hover:text-[#060708]"
            >
              BAG [{totalCount}]
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#27272A] bg-[#060708] px-4 py-4 md:hidden">
            <div className="flex flex-col divide-y divide-[#27272A] font-mono text-xs uppercase tracking-[0.18em]">
              <Link href="/men" onClick={() => setMobileMenuOpen(false)} className="py-3 text-[#F3F0E9]">
                01 // MEN
              </Link>
              <Link href="/women" onClick={() => setMobileMenuOpen(false)} className="py-3 text-[#F3F0E9]">
                02 // WOMEN
              </Link>
              <Link href="/most-wanted" onClick={() => setMobileMenuOpen(false)} className="py-3 text-[#D4D4D8]">
                03 // MOST WANTED
              </Link>
              <Link href="/reels" onClick={() => setMobileMenuOpen(false)} className="py-3 text-[#F3F0E9]">
                04 // REELS
              </Link>
            </div>
          </div>
        )}
      </header>

      <SignInModal isOpen={signInOpen} onClose={() => setSignInOpen(false)} />
    </>
  );
}
