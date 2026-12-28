import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getSettings } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: {
      default: `${settings.site_name} | ${settings.tagline}`,
      template: `%s | ${settings.site_name}`,
    },
    description:
      "Güneş kontrol, aynalı, buzlu, dekoratif ve güvenlik cam filmi uygulamaları. Simülatörle deneyin, fiyatınızı hesaplayın.",
    openGraph: { locale: "tr_TR", type: "website", siteName: settings.site_name },
  };
}

export const viewport: Viewport = {
  themeColor: "#07111f",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tr"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
