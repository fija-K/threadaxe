"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useBagStore } from "@/src/store/bag-store";
import { useCommunityStore } from "@/src/store/community-store";
import { ThemeToggleButton, useTheme } from "@/src/components/ThemeProvider";
import { SignInModal } from "@/src/components/SignInModal";
import { SearchModal } from "@/src/components/SearchModal";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const { items, wishlistIds, openBag } = useBagStore();
  const user = useCommunityStore((s) => s.user);
  const { theme } = useTheme();
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
  const wishlistCount = wishlistIds.length;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)]/95 backdrop-blur-md">
        {/* Clean single-line announcement bar */}
        <div className="bg-[var(--ta-ui-invert-bg)] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-[var(--ta-ui-invert-fg)]">
          Free shipping over ₹1,499 &middot; Use code THREAD10 for 10% off
        </div>

        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6">
          {/* Left: Hamburger + Nav Links (desktop) */}
          <div className="flex items-center gap-4 md:flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-8 w-8 shrink-0 items-center justify-center text-[var(--ta-ui-fg)] md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <nav className="hidden items-center gap-6 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ta-ui-muted)] md:flex">
              <Link href="/men" className="whitespace-nowrap transition hover:text-[var(--ta-ui-fg)]">
                Men
              </Link>
              <Link href="/women" className="whitespace-nowrap transition hover:text-[var(--ta-ui-fg)]">
                Women
              </Link>
              <Link href="/most-wanted" className="whitespace-nowrap transition hover:text-[var(--ta-ui-fg)]">
                Most Wanted
              </Link>
              <Link href="/reels" className="whitespace-nowrap transition hover:text-[var(--ta-ui-fg)]">
                Reels
              </Link>
            </nav>
          </div>

          {/* Center: Non-overlapping Brand Logo */}
          <Link href="/" className="flex shrink-0 items-center justify-center px-1 sm:px-2">
            <img
              src={
                theme === "light"
                  ? "/brand/logos/threadaxe-wordmark-black.svg"
                  : "/brand/logos/threadaxe-wordmark-white.svg"
              }
              alt="ThreadAxe"
              className="h-3.5 w-auto sm:h-5"
            />
          </Link>

          {/* Right: Utility Actions (Mobile: ONLY User & Cart; Desktop: Search, Wishlist, User, Theme, Cart) */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 md:flex-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 items-center gap-1.5 px-2 text-xs font-medium text-[var(--ta-ui-fg)] transition hover:opacity-75 md:flex"
              aria-label="Search products"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/wishlist"
              className="relative hidden h-9 items-center gap-1 px-2 text-xs font-medium text-[var(--ta-ui-fg)] transition hover:opacity-75 md:flex"
              aria-label="Wishlist"
            >
              <Heart className={`h-4 w-4 ${wishlistCount > 0 ? "fill-[#E86870] text-[#E86870]" : ""}`} />
              {wishlistCount > 0 && <span className="text-[11px]">{wishlistCount}</span>}
            </Link>

            <button
              type="button"
              onClick={() => setSignInOpen(true)}
              className="flex h-9 items-center gap-1.5 px-1.5 text-xs font-medium text-[var(--ta-ui-fg)] transition hover:opacity-75 sm:px-2"
              aria-label="Account"
            >
              <User className="h-4 w-4" />
              <span className="hidden lg:inline">{user ? user.name : "Sign in"}</span>
            </button>

            <div className="hidden md:flex">
              <ThemeToggleButton />
            </div>

            <button
              type="button"
              onClick={openBag}
              className="flex h-9 items-center gap-1 px-1.5 text-xs font-medium uppercase tracking-wider text-[var(--ta-ui-fg)] transition hover:opacity-75 sm:px-2"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{totalCount}</span>
            </button>
          </div>
        </div>

        {/* Smooth Left-to-Right Slide-Over Hamburger Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            {/* Slide-in Panel */}
            <aside className="flex h-[100dvh] w-[82vw] max-w-xs flex-col justify-between bg-[var(--ta-ui-bg)] p-5 text-[var(--ta-ui-fg)] shadow-2xl transition-transform duration-300 ease-out">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--ta-ui-border)] pb-4">
                  <img
                    src={
                      theme === "light"
                        ? "/brand/logos/threadaxe-wordmark-black.svg"
                        : "/brand/logos/threadaxe-wordmark-white.svg"
                    }
                    alt="ThreadAxe"
                    className="h-4 w-auto"
                  />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 text-[var(--ta-ui-muted)] hover:text-[var(--ta-ui-fg)]"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-5 flex flex-col space-y-1 text-base font-medium">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSearchOpen(true);
                    }}
                    className="flex items-center gap-3 py-3 text-left"
                  >
                    <Search className="h-4 w-4" />
                    <span>Search</span>
                  </button>
                  <Link href="/men" onClick={() => setMobileMenuOpen(false)} className="py-3">
                    Men
                  </Link>
                  <Link href="/women" onClick={() => setMobileMenuOpen(false)} className="py-3">
                    Women
                  </Link>
                  <Link href="/most-wanted" onClick={() => setMobileMenuOpen(false)} className="py-3">
                    Most Wanted
                  </Link>
                  <Link href="/reels" onClick={() => setMobileMenuOpen(false)} className="py-3">
                    Reels
                  </Link>
                  <Link
                    href="/wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-3"
                  >
                    <Heart className={`h-4 w-4 ${wishlistCount > 0 ? "fill-[#E86870] text-[#E86870]" : ""}`} />
                    <span>Wishlist {wishlistCount > 0 ? `(${wishlistCount})` : ""}</span>
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--ta-ui-border)] pt-4">
                <span className="text-xs text-[var(--ta-ui-muted)]">Appearance</span>
                <ThemeToggleButton />
              </div>
            </aside>

            {/* Dimmed Backdrop */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 bg-black/70 backdrop-blur-sm"
              aria-label="Close menu backdrop"
            />
          </div>
        )}
      </header>

      <SignInModal isOpen={signInOpen} onClose={() => setSignInOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
