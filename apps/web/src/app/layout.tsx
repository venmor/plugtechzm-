import type { Metadata, Viewport } from "next";
import { brandConfig } from "@plugtechzm/shared";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${brandConfig.domain}`),
  manifest: "/manifest.webmanifest",
  title: {
    default: "PlugTechZM | Trusted Electronics Marketplace in Zambia",
    template: "%s | PlugTechZM",
  },
  description:
    "Shop inspected smartphones, laptops, gaming PCs, cameras, accessories, UK used devices, refurbished electronics, and layby-ready deals from PlugTechZM in Zambia.",
  openGraph: {
    title: "PlugTechZM | Trusted Electronics Marketplace",
    description: "Verified devices, transparent condition grading, layby options, warranty coverage, and fast delivery across Zambia.",
    type: "website",
    url: "https://plugtechzm.app",
    images: [
      {
        url: "/plugtech2nd.png",
        width: 1254,
        height: 1254,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PlugTechZM | Trusted Electronics Marketplace",
    description: "Verified electronics, transparent grading, layby options, and Zambia-wide delivery.",
  },
};

export const viewport: Viewport = {
  themeColor: "#59b80f",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
