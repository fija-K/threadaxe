import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/src/components/Navbar";
import { BagDrawer } from "@/src/components/BagDrawer";
import { QueryProvider } from "@/src/components/QueryProvider";
import { ThemeProvider } from "@/src/components/ThemeProvider";
import { MobileBottomNav } from "@/src/components/MobileBottomNav";

export const metadata: Metadata = {
  title: "THREADAXE // Unisex Gothic Streetwear & Custom Cybersigil Prints",
  description: "240-380 GSM heavy cotton tees & hoodies with Y2K cybersigil DTF sticker prints.",
  icons: { icon: "/brand/icons/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#060708] text-[#F3F0E9] antialiased selection:bg-[#F3F0E9] selection:text-[#060708]">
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
