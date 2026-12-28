import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/icons";
import { BeforeAfter } from "@/components/site/before-after";
import { CallToAction, PageHero } from "@/components/site/sections";
import { WindowScene } from "@/components/site/window-scene";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Hakkımızda" };

const VALUES: { icon: IconName; title: string; text: string }[] = [
  { icon: "eye", title: "Açık bilgilendirme", text: "Her filmin ne yapıp ne yapamayacağını uygulamadan önce anlatırız." },
  { icon: "check", title: "Özenli uygulama", text: "Cam temizliği ve kenar kesimi, sonucun kalitesini belirler; aceleye getirmeyiz." },
  { icon: "clock", title: "Planlı çalışma", text: "Ev ve iş yerinizin düzenine uygun bir gün ve saat belirleriz." },
];

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero eyebrow="Hakkımızda" title={settings.site_name} text={settings.tagline} />
      <section className="container-page grid items-center gap-10 py-14 lg:grid-cols-2">
        <div className="space-y-4 text-[17px] leading-relaxed text-slate-700">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Doğru cama doğru film</h2>
          <p>
            Ev, ofis ve mağaza camları için mimari cam filmi uygulaması yapıyoruz. Güneş kontrolü, mahremiyet,
            dekorasyon ve güvenlik ihtiyaçlarının her biri farklı bir film gerektirir.
          </p>
          <p>
            Bu yüzden işe ürün satmakla değil, camın yönünü, tipini ve sizin beklentinizi anlamakla başlıyoruz.
          </p>
        </div>
        <BeforeAfter
          before={<WindowScene view="outside" />}
          after={<WindowScene view="outside" film="mirror" />}
          className="aspect-[4/3]"
        />
      </section>
      <section className="bg-slate-50 py-14">
        <ul className="container-page grid gap-5 md:grid-cols-3">
          {VALUES.map((value) => (
            <li key={value.title} className="card reveal p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-ink text-sky-300">
                <Icon name={value.icon} className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{value.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{value.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}
