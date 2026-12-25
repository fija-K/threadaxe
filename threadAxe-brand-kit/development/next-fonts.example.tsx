// Example for Next.js App Router; adapt to your existing root layout.
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${space.variable}`}><body>{children}</body></html>;
}
/* Add to globals.css after tokens.css:
html {
  --ta-font-display: var(--font-space), Arial, sans-serif;
  --ta-font-body: var(--font-inter), Arial, sans-serif;
}
body { font-family: var(--ta-font-body); }
*/
