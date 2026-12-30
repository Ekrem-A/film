import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getSettings } from "@/lib/data";
import { generateOrganizationSchema } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${settings.site_name} | ${settings.tagline}`,
      template: `%s | ${settings.site_name}`,
    },
    description:
      "İstanbul'da profesyonel güneş kontrol, aynalı, buzlu, dekoratif ve güvenlik cam filmi uygulaması. Ücretsiz teklif, yerinde ölçüm, simülatör ve hesaplayıcı.",
    keywords: [
      "cam filmi",
      "güneş kontrol filmi",
      "aynalı cam filmi",
      "buzlu cam filmi",
      "güvenlik cam filmi",
      "İstanbul cam filmi",
      "cam filmi uygulaması",
      "cam filmi fiyatı",
      "dekoratif cam filmi",
    ],
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: siteUrl,
    },
    openGraph: {
      locale: "tr_TR",
      type: "website",
      siteName: settings.site_name,
      title: `${settings.site_name} | ${settings.tagline}`,
      description:
        "İstanbul'da profesyonel güneş kontrol, aynalı, buzlu, dekoratif ve güvenlik cam filmi uygulaması.",
      url: siteUrl,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: settings.site_name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${settings.site_name} | ${settings.tagline}`,
      description:
        "İstanbul'da profesyonel güneş kontrol, aynalı, buzlu, dekoratif ve güvenlik cam filmi uygulaması.",
      images: ["/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#07111f",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSettings();
  const organizationSchema = generateOrganizationSchema(settings);

  return (
    <html
      lang="tr"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <StructuredData data={organizationSchema} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
