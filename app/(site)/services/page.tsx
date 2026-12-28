import type { Metadata } from "next";
import { FilmSimulator } from "@/components/site/film-simulator";
import { CallToAction, PageHero, SectionHeading, ServiceCards } from "@/components/site/sections";
import { getServices } from "@/lib/data";

export const metadata: Metadata = { title: "Hizmetler" };

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <PageHero eyebrow="Hizmetler" title="Cam filmi çeşitleri" text="Isı, mahremiyet, dekorasyon ve güvenlik için farklı çözümler." />
      <section className="container-page py-14">
        <ServiceCards services={services} />
      </section>
      <section className="bg-slate-50 py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Karşılaştırın" title="Kararsız mısınız? Camda deneyin" />
          <FilmSimulator />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
