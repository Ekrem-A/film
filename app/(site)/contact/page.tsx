import type { Metadata } from "next";
import { Icon, WhatsAppIcon, type IconName } from "@/components/icons";
import { ContactForm } from "@/components/site/contact-form";
import { PageHero } from "@/components/site/sections";
import { getServices, getSettings } from "@/lib/data";
import { telHref, whatsappHref } from "@/lib/utils";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Ücretsiz teklif almak için bizimle iletişime geçin. Telefon, e-posta, WhatsApp veya iletişim formu aracılığıyla bize ulaşabilirsiniz.",
};

export default async function ContactPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  const rows: { icon: IconName; label: string; value: string; href?: string }[] = [
    { icon: "phone", label: "Telefon", value: settings.phone, href: telHref(settings.phone) },
    { icon: "mail", label: "E-posta", value: settings.email, href: `mailto:${settings.email}` },
    {
      icon: "pin",
      label: "Adres",
      value: settings.address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`,
    },
    { icon: "clock", label: "Çalışma saatleri", value: settings.working_hours },
  ];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: `${siteUrl}/` },
    { name: "İletişim", url: `${siteUrl}/contact` },
  ]);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <PageHero eyebrow="İletişim" title="Teklif isteyin" text="Cam sayısını ve yaklaşık ölçüleri yazmanız daha hızlı dönüş yapmamızı sağlar." />
      <section className="container-page grid items-start gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="order-2 space-y-3 lg:order-1">
          {rows.filter((row) => row.value).map((row) => (
            <div key={row.label} className="card flex items-center gap-4 p-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky-100 text-sky-700">
                <Icon name={row.icon} className="size-6" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-slate-500">{row.label}</p>
                {row.href ? (
                  <a href={row.href} className="break-words font-semibold hover:text-sky-700" {...(row.icon === "pin" && { target: "_blank", rel: "noopener noreferrer" })}>
                    {row.value}
                  </a>
                ) : (
                  <p className="font-semibold">{row.value}</p>
                )}
              </div>
            </div>
          ))}
          {settings.whatsapp && (
            <a href={whatsappHref(settings.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn w-full bg-emerald-500 text-white">
              <WhatsAppIcon /> WhatsApp ile yazın
            </a>
          )}
        </div>
        <div className="order-1 lg:order-2">
          <ContactForm services={services.map((s) => s.name)} />
        </div>
      </section>
    </>
  );
}
