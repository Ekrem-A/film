import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/icons";
import { FilmSimulator } from "@/components/site/film-simulator";
import { CallToAction, PageHero, SectionHeading, ServiceCards } from "@/components/site/sections";
import { getServices } from "@/lib/data";
import { formatTL } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = (await getServices()).find((s) => s.slug === slug);
  return service ? { title: service.name, description: service.short_description } : {};
}

export default function ServicePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ink" />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}

async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const services = await getServices();
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHero eyebrow="Hizmet" title={service.name} text={service.short_description} />

      <section className="container-page grid items-start gap-8 py-14 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="space-y-4 text-[17px] leading-relaxed text-slate-700">
            {(service.description ?? "").split(/\n+/).map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          {service.features && service.features.length > 0 && (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li key={feature} className="card flex items-center gap-3 p-4 font-medium">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky-100 text-sky-700">
                    <Icon name="check" className="size-4" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="card p-6 lg:sticky lg:top-24">
          {service.price_base ? (
            <>
              <p className="text-sm text-slate-500">m² başlangıç fiyatı (KDV hariç)</p>
              <p className="text-3xl font-extrabold">{formatTL(service.price_base)}</p>
            </>
          ) : (
            <p className="font-semibold">Fiyat, ölçü ve cam tipine göre belirlenir.</p>
          )}
          <Link href="/contact" className="btn btn-primary mt-5 w-full">Teklif isteyin</Link>
          <Link href="/calculator" className="btn btn-outline mt-3 w-full">Alan hesaplayın</Link>
        </aside>
      </section>

      {service.film_style && (
        <section className="bg-slate-50 py-14">
          <div className="container-page">
            <SectionHeading eyebrow="Simülatör" title="Camda görünümü" />
            <FilmSimulator initialFilm={service.film_style} />
          </div>
        </section>
      )}

      <section className="container-page pt-14">
        <SectionHeading eyebrow="Diğer seçenekler" title="Bunlar da ilginizi çekebilir" />
        <ServiceCards services={services.filter((s) => s.slug !== slug).slice(0, 3)} />
      </section>
      <CallToAction />
    </>
  );
}
