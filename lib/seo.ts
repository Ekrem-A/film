import type { LocalBusiness, BreadcrumbList } from "schema.org";

export function generateOrganizationSchema(settings: {
  site_name: string;
  phone: string;
  email: string;
  address: string;
  instagram: string;
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const schema: LocalBusiness & { "@context": string } = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": baseUrl,
    name: settings.site_name,
    url: baseUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressCountry: "TR",
      addressRegion: "İstanbul",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      telephone: settings.phone,
      email: settings.email,
      areaServed: "TR",
      availableLanguage: "tr",
    },
    sameAs: settings.instagram ? [settings.instagram] : [],
    image: `${baseUrl}/og-image.jpg`,
    priceRange: "$$",
    description: "Profesyonel güneş kontrol, aynalı, buzlu, dekoratif ve güvenlik cam filmi uygulaması",
  };

  return schema;
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  const schema: BreadcrumbList & { "@context": string } = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return schema;
}

export function generateServiceSchema(service: {
  name: string;
  slug: string;
  description?: string;
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    url: `${baseUrl}/services/${service.slug}`,
    description: service.description || service.name,
    serviceType: "Window Film Application",
    areaServed: "TR",
    provider: {
      "@type": "LocalBusiness",
      name: "Cam Filmi Atölyesi",
      url: baseUrl,
    },
  };
}
