import type { Metadata } from "next";
import pkg from "../../package.json";
import { DemoProviders } from "../components/demo-providers";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { paletteVars, palettes } from "../lib/palettes";
import "./globals.css";

export const metadata: Metadata = {
  title: "admin-kit · Facilitra",
  description: pkg.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={paletteVars(palettes.facilitra) as React.CSSProperties}>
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
