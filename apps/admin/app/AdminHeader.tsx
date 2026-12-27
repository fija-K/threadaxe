"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";

export function AdminHeader() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("threadaxe_theme") as "dark" | "light" | null;
    const initial = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(initial);
  }, []);

  function toggleTheme() {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      window.localStorage.setItem("threadaxe_theme", next);
      document.documentElement.classList.remove("dark", "light");
      document.documentElement.classList.add(next);
      return next;
    });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#060708]">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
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
            <span className="border border-[#3F3F46] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
              ADMIN // CONSOLE
            </span>
          </Link>
        </div>

        <nav className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.16em] text-[#D4D4D8]">
          <Link href="/" className="hover:text-[#F3F0E9]">
            OVERVIEW
          </Link>
          <Link href="/products" className="hover:text-[#F3F0E9]">
            PRODUCTS
          </Link>
          <Link href="/orders" className="hover:text-[#F3F0E9]">
            ORDERS &amp; DTF
          </Link>
          <Link href="/reels" className="hover:text-[#F3F0E9]">
            REEL APPROVAL
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-1.5 border border-[#3F3F46] px-2.5 py-1 text-[10px] text-[#F3F0E9] hover:border-[#F3F0E9]"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{theme === "dark" ? "LIGHT" : "DARK"}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
