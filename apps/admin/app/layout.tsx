import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "THREADAXE // ADMIN CONSOLE",
  description: "Central operations console for ThreadAxe storefront, DTF stickers, and Jewar fulfillment.",
  icons: { icon: "/brand/icons/favicon.svg" },
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#060708] text-[#F3F0E9] antialiased">
        <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#060708]">
          <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <img
                  src="/brand/logos/threadaxe-wordmark-white.svg"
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
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
