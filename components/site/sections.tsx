import Image from "next/image";
import Link from "next/link";
import { FAQ_ITEMS } from "@/lib/constants";
import type { PortfolioItem, Service } from "@/lib/types";
import { formatTL } from "@/lib/utils";
import { Icon } from "../icons";
import { BeforeAfter } from "./before-after";
import { WindowScene } from "./window-scene";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string | null }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-14 text-white sm:py-20">
      <div className="hero-grid absolute inset-0 -z-10" />
      <div className="absolute -right-24 -top-24 -z-10 size-80 animate-drift rounded-full bg-sky-500/30 blur-3xl" />
      <div className="container-page animate-rise">
        <p className="eyebrow text-sky-300">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{text}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="reveal mx-auto mb-10 max-w-2xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 leading-relaxed text-slate-600">{text}</p>}
    </div>
  );
}

export function ServiceVisual({ service }: { service: Service }) {
  if (service.image_url) {
    return <Image src={service.image_url} alt={service.name} fill sizes="(max-width: 640px) 100vw, 400px" className="object-cover" />;
  }
  const film = service.film_style ?? "tint";
  return <WindowScene film={film} view={["mirror", "frosted", "striped"].includes(film) ? "outside" : "inside"} />;
}

export function ServiceCards({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <li key={service.id} className="reveal">
          <Link
            href={`/services/${service.slug}`}
            className="card sheen group flex h-full flex-col transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-sky-900/10"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <ServiceVisual service={service} />
            </div>
            <div className="flex grow flex-col p-5">
              <h3 className="text-lg font-bold">{service.name}</h3>
              <p className="mt-2 grow text-[15px] leading-relaxed text-slate-600">{service.short_description}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600">
                  İncele <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </span>
                {service.price_base ? (
                  <span className="text-sm font-semibold text-slate-500">{formatTL(service.price_base)} / m²</span>
                ) : null}
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const demos = [
    { title: "Cephede aynalı film", film: "mirror" as const },
    { title: "Toplantı odasında şeritli film", film: "striped" as const },
    { title: "Banyoda buzlu film", film: "frosted" as const },
    { title: "Salonda güneş kontrol filmi", film: "tint" as const },
  ];

  if (!items.length) {
    return (
      <>
        <ul className="grid gap-6 md:grid-cols-2">
          {demos.map((demo) => (
            <li key={demo.title} className="card reveal overflow-hidden p-3">
              <BeforeAfter
                before={<WindowScene view="outside" />}
                after={<WindowScene view="outside" film={demo.film} />}
              />
              <p className="px-2 pb-1 pt-3 font-semibold">{demo.title}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-sm text-slate-500">Görseller temsili çizimlerdir.</p>
      </>
    );
  }

  const photo = (src: string, alt: string) => (
    <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
  );

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="card reveal overflow-hidden p-3">
          {item.before_image_url && item.after_image_url ? (
            <BeforeAfter
              before={photo(item.before_image_url, `${item.title} - öncesi`)}
              after={photo(item.after_image_url, `${item.title} - sonrası`)}
              beforeLabel="Öncesi"
              afterLabel="Sonrası"
            />
          ) : (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 sm:aspect-[16/10]">
              {item.after_image_url && photo(item.after_image_url, item.title)}
            </div>
          )}
          <div className="px-2 pb-1 pt-3">
            <p className="font-semibold">{item.title}</p>
            {item.service_type && <p className="text-sm font-medium text-sky-600">{item.service_type}</p>}
            {item.description && <p className="mt-1 text-sm text-slate-600">{item.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ limit }: { limit?: number }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQ_ITEMS.slice(0, limit).map((item) => (
        <details key={item.question} name="faq" className="card group px-5 open:shadow-lg">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <Icon name="plus" className="size-5 shrink-0 text-sky-600 transition group-open:rotate-45" />
          </summary>
          <p className="pb-5 leading-relaxed text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CallToAction() {
  return (
    <section className="container-page py-16">
      <div className="reveal relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-600 via-sky-700 to-ink px-6 py-12 text-center text-white sm:px-12">
        <div className="hero-grid absolute inset-0 -z-10" />
        <h2 className="text-2xl font-extrabold sm:text-4xl">Camlarınız için doğru filmi birlikte seçelim</h2>
        <p className="mx-auto mt-3 max-w-xl text-sky-100">
          Ölçülerinizi ve ihtiyacınızı yazın, size uygun film seçenekleriyle dönüş yapalım.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="btn bg-white text-ink">Teklif isteyin</Link>
          <Link href="/calculator" className="btn btn-ghost">Fiyat hesaplayın</Link>
        </div>
      </div>
    </section>
  );
}
