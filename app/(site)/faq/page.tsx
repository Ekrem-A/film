import type { Metadata } from "next";
import { CallToAction, Faq, PageHero } from "@/components/site/sections";

export const metadata: Metadata = { title: "Sık Sorulan Sorular" };

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="SSS" title="Sık sorulan sorular" />
      <section className="container-page py-14">
        <Faq />
      </section>
      <CallToAction />
    </>
  );
}
