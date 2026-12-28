import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/src/components/Navbar";
import { BagDrawer } from "@/src/components/BagDrawer";
import { QueryProvider } from "@/src/components/QueryProvider";
import { ThemeProvider } from "@/src/components/ThemeProvider";
import { MobileBottomNav } from "@/src/components/MobileBottomNav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "ThreadAxe — Unisex Gothic Streetwear",
  description: "Unisex gothic streetwear, distressed knits, and custom prints.",
  icons: { icon: "/brand/icons/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${space.variable}`}>
      <body className="min-h-screen antialiased selection:bg-[var(--ta-ui-invert-bg)] selection:text-[var(--ta-ui-invert-fg)]">
        <ThemeProvider>
          <QueryProvider>
            <Navbar />
            <main className="pb-16 md:pb-0">{children}</main>
            <MobileBottomNav />
            <BagDrawer />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
