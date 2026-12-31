import { cacheLife } from "next/cache";
import Link from "next/link";
import { NAV_LINKS, type SiteSettings } from "@/lib/constants";
import { telHref, whatsappHref } from "@/lib/utils";
import { Icon, WhatsAppIcon } from "../icons";
import { Logo } from "./logo";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ settings }: { settings: SiteSettings }) {
  const contacts = [
    { icon: "phone" as const, value: settings.phone, href: telHref(settings.phone) },
    { icon: "mail" as const, value: settings.email, href: `mailto:${settings.email}` },
    { icon: "pin" as const, value: settings.address },
    { icon: "clock" as const, value: settings.working_hours },
  ].filter((item) => item.value);

  return (
    <footer className="bg-ink pb-28 pt-14 text-slate-300 lg:pb-10">
      <div className="container-page grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo siteName={settings.site_name} />
          <p className="mt-3 max-w-sm leading-relaxed">{settings.tagline}</p>
          {settings.instagram && (
            <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5 min-h-10 text-sm">
              Instagram
            </a>
          )}
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Sayfalar</p>
          <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-1">
            {[...NAV_LINKS, { href: "/faq", label: "Sık Sorulan Sorular" }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-1.5 hover:text-sky-300">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">İletişim</p>
          <ul className="space-y-3">
            {contacts.map((item) => (
              <li key={item.icon} className="flex items-start gap-3">
                <Icon name={item.icon} className="mt-0.5 size-5 shrink-0 text-sky-400" />
                {item.href ? (
                  <a href={item.href} className="break-all hover:text-white">{item.value}</a>
                ) : (
                  <span>{item.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
        © <CurrentYear /> {settings.site_name}. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}

// Telefonda başparmakla ulaşılan sabit iletişim çubuğu; masaüstünde yuvarlak WhatsApp butonu.
export function FloatingActions({ settings }: { settings: SiteSettings }) {
  const { phone, whatsapp } = settings;
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        {phone ? (
          <a href={telHref(phone)} className="btn btn-dark flex-1">
            <Icon name="phone" /> Ara
          </a>
        ) : (
          <Link href="/calculator" className="btn btn-dark flex-1">Fiyat hesapla</Link>
        )}
        {whatsapp ? (
          <a href={whatsappHref(whatsapp)} target="_blank" rel="noopener noreferrer" className="btn flex-1 bg-emerald-500 text-white">
            <WhatsAppIcon /> WhatsApp
          </a>
        ) : (
          <Link href="/contact" className="btn btn-primary flex-1">Teklif al</Link>
        )}
      </div>
      {whatsapp && (
        <a
          href={whatsappHref(whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile yazın"
          className="fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 transition hover:scale-110 lg:grid"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      )}
    </>
  );
}
