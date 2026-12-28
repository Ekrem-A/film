import type { Metadata } from "next";
import { Calculator } from "@/components/site/calculator";
import { PageHero } from "@/components/site/sections";
import { getServices, getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Fiyat Hesaplayıcı" };

export default async function CalculatorPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);

  return (
    <>
      <PageHero eyebrow="Hesaplayıcı" title="Cam ölçülerinizi girin" text="Toplam alanı, 152 cm'lik rulodan sarfiyatı ve fireyi anında görün." />
      <section className="container-page py-10 sm:py-14">
        <Calculator
          films={services.map((s) => ({ name: s.name, price: s.price_base ? Number(s.price_base) : null }))}
          minPrice={Number(settings.min_order_price) || 0}
          vatRate={Number(settings.vat_rate) || 0}
          whatsapp={settings.whatsapp}
        />
      </section>
    </>
  );
}
