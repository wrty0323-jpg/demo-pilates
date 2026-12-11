import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import "@fontsource/nanum-myeongjo/400.css";
import "@fontsource/nanum-myeongjo/700.css";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: siteConfig.meta.title,
  description: siteConfig.meta.description,
  openGraph: { title: siteConfig.meta.title, description: siteConfig.meta.description, siteName: siteConfig.brand.name },
};

export const viewport: Viewport = {
  width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: siteConfig.theme["--primary"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang={siteConfig.lang} style={siteConfig.theme as CSSProperties}><body id="top">{children}</body></html>;
}
