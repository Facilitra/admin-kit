import type { Metadata } from "next";
import { DM_Sans, Inter, JetBrains_Mono } from "next/font/google";
import pkg from "../../package.json";
import { DemoProviders } from "../components/demo-providers";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { paletteVars, palettes } from "../lib/palettes";
import "./globals.css";

// Downloaded at build time and served from /admin-kit/_next/static/media.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "admin-kit · Facilitra",
  description: pkg.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSans.variable} ${mono.variable}`}
      style={paletteVars(palettes.facilitra) as React.CSSProperties}
    >
      <body>
        <DemoProviders>
          <SiteHeader />
          {children}
          <SiteFooter />
        </DemoProviders>
      </body>
    </html>
  );
}
