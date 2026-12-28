"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Film, Home, ShoppingBag, Sparkles, User } from "lucide-react";
import { useBagStore } from "@/src/store/bag-store";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { items, openBag } = useBagStore();
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);

  if (pathname.startsWith("/product/")) return null;

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/men", label: "Men", icon: User },
    { href: "/women", label: "Women", icon: Sparkles },
    { href: "/reels", label: "Reels", icon: Film },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[var(--ta-ui-border)] bg-[var(--ta-ui-bg)]/95 backdrop-blur-md md:hidden"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium ${
              active ? "text-[var(--ta-ui-fg)]" : "text-[var(--ta-ui-muted)]"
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
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium text-[var(--ta-ui-fg)]"
      >
        <ShoppingBag className="h-4 w-4" />
        <span>Bag ({totalCount})</span>
      </button>
    </nav>
  );
}
