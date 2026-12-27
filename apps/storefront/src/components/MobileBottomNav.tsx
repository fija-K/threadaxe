"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Film, Home, ShoppingBag, Sparkles, User } from "lucide-react";
import { useBagStore } from "@/src/store/bag-store";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { items, openBag } = useBagStore();
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);

  // Hide on Product Detail Page where the sticky Size + Add to Bag bar is shown
  if (pathname.startsWith("/product/")) return null;

  const navItems = [
    { href: "/", label: "HOME", icon: Home },
    { href: "/men", label: "MEN", icon: User },
    { href: "/women", label: "WOMEN", icon: Sparkles },
    { href: "/reels", label: "REELS", icon: Film },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#27272A] bg-[#060708]/95 backdrop-blur-md md:hidden"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center gap-1 py-2.5 font-mono text-[9px] uppercase tracking-wider ${
              active ? "text-[#F3F0E9] font-bold" : "text-[#A1A1AA]"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}

      <button
        type="button"
        onClick={openBag}
        className="flex flex-col items-center justify-center gap-1 py-2.5 font-mono text-[9px] uppercase tracking-wider text-[#F3F0E9]"
      >
        <ShoppingBag className="h-4 w-4" />
        <span>BAG [{totalCount}]</span>
      </button>
    </nav>
  );
}
