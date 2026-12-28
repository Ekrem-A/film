import type { Metadata } from "next";
import { CallToAction, PageHero, PortfolioGrid } from "@/components/site/sections";
import { getPortfolio } from "@/lib/data";

export const metadata: Metadata = { title: "Çalışmalar" };

export default async function PortfolioPage() {
  const items = await getPortfolio();

  return (
    <>
      <PageHero eyebrow="Çalışmalar" title="Öncesi ve sonrası" text="Kaydırıcıyı hareket ettirerek filmin farkını görün." />
      <section className="container-page py-14">
        <PortfolioGrid items={items} />
      </section>
      <CallToAction />
    </>
  );
}
