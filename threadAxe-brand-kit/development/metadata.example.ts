import type { Metadata } from "next";
export const metadata: Metadata = {
  title: { default: "ThreadAxe | Cut Through the Ordinary", template: "%s | ThreadAxe" },
  description: "Streetwear built for individuality. Discover the latest ThreadAxe drops.",
  manifest: "/manifest.webmanifest",
  icons: { icon: [{ url: "/brand/icons/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }], apple: "/brand/icons/apple-touch-icon.png" },
  openGraph: { type: "website", title: "ThreadAxe", description: "Cut through the ordinary.", images: [{ url: "/brand/social/og-image.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/brand/social/og-image.png"] },
  // Add metadataBase: new URL("https://your-production-domain") after domain selection.
};
