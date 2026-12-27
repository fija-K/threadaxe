import type { Metadata } from "next";
import "./globals.css";
import { AdminHeader } from "./AdminHeader";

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
        <AdminHeader />
        <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
