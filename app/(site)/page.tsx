import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { BeforeAfter } from "@/components/site/before-after";
import { FilmSimulator } from "@/components/site/film-simulator";
import { CallToAction, Faq, PortfolioGrid, SectionHeading, ServiceCards } from "@/components/site/sections";
import { WindowScene } from "@/components/site/window-scene";
import { getPortfolio, getServices, getSettings } from "@/lib/data";

const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: "sun", title: "Isı ve parlama kontrolü", text: "Güneşten gelen ısıyı ve ekrandaki yansımaları azaltır." },
  { icon: "eye", title: "Mahremiyet", text: "Perdeyi kapatmadan içerisinin görünmesini sınırlar." },
  { icon: "shield", title: "Güvenlik", text: "Cam kırıldığında parçaların etrafa saçılmasını azaltır." },
  { icon: "bolt", title: "UV koruması", text: "Mobilya, parke ve kumaşların solmasını yavaşlatır." },
];

const STEPS = [
  { title: "Keşif", text: "Camlarınızı ve ihtiyacınızı dinliyor, ölçü alıyoruz." },
  { title: "Film seçimi", text: "Numuneler üzerinden size uygun filmi birlikte belirliyoruz." },
  { title: "Uygulama", text: "Cam temizliği ve kesimin ardından film yerine uygulanır." },
  { title: "Teslim", text: "İşi birlikte kontrol ediyor, bakım önerilerini paylaşıyoruz." },
];

export default async function HomePage() {
  const [services, portfolio, settings] = await Promise.all([getServices(), getPortfolio(), getSettings()]);
  const areas = settings.service_areas.split(",").map((a) => a.trim()).filter(Boolean);
  const marquee = services.map((s) => s.name);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="hero-grid absolute inset-0 -z-10" />
        <div className="absolute -left-32 top-0 -z-10 size-96 animate-drift rounded-full bg-sky-600/30 blur-3xl" />
        <div className="absolute -right-24 bottom-0 -z-10 size-96 animate-drift rounded-full bg-cyan-400/20 blur-3xl [animation-delay:-9s]" />

        <div className="container-page grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1fr_1.1fr]">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-sky-200">
              <Icon name="pin" className="size-4" /> {settings.address}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
              Camlarınıza{" "}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-200 to-sky-400 bg-clip-text text-transparent">
                konfor ve mahremiyet
              </span>{" "}
              katın
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              Ev, ofis ve mağazalar için güneş kontrol, aynalı, buzlu, dekoratif ve güvenlik cam filmi uygulaması.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">
                Ücretsiz teklif isteyin <Icon name="arrow" />
              </Link>
              <a href="#simulator" className="btn btn-ghost">Filmi camda deneyin</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              {["Yerinde ölçüm", "İhtiyaca göre film seçimi", "Temiz işçilik"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="check" className="size-4 text-cyan-300" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-rise [animation-delay:150ms]">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-2 shadow-2xl shadow-sky-500/20 backdrop-blur sm:p-3">
              <BeforeAfter
                before={<WindowScene view="inside" eager />}
                after={<WindowScene view="inside" film="tint" eager />}
                className="aspect-[4/3]"
              />
            </div>
            <p className="mt-3 text-center text-sm text-slate-400">Kaydırarak filmli ve filmsiz görünümü karşılaştırın.</p>
          </div>
        </div>

        <div className="overflow-hidden border-t border-white/10 py-4" aria-hidden="true">
          <div className="flex w-max animate-marquee">
            {[...marquee, ...marquee, ...marquee, ...marquee].map((name, i) => (
              <span key={i} className="flex items-center gap-4 pr-4 text-sm font-semibold uppercase tracking-widest text-slate-400">
                {name} <span className="size-1.5 rounded-full bg-sky-400" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <li key={benefit.title} className="card sheen reveal p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="grid size-12 place-items-center rounded-2xl bg-sky-100 text-sky-700">
                <Icon name={benefit.icon} className="size-6" />
              </span>
              <h2 className="mt-4 text-lg font-bold">{benefit.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="simulator" className="scroll-mt-20 bg-slate-50 py-14 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Film simülatörü"
            title="Camda nasıl görüneceğini deneyin"
            text="Film türünü seçin; içeriden ve dışarıdan, gündüz ve gece farkını görün."
          />
          <FilmSimulator />
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <SectionHeading eyebrow="Hizmetler" title="İhtiyacınıza uygun film" />
        <ServiceCards services={services} />
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-14 text-white sm:py-20">
        <div className="hero-grid absolute inset-0 -z-10" />
        <div className="container-page">
          <h2 className="reveal text-center text-2xl font-extrabold sm:text-4xl">Dört adımda uygulama</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="reveal rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <span className="bg-gradient-to-br from-sky-300 to-cyan-100 bg-clip-text text-5xl font-extrabold text-transparent">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="reveal mt-8 flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-r from-sky-500/20 to-cyan-400/10 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h3 className="text-xl font-bold">Ne kadar film gerekir?</h3>
              <p className="mt-1 text-slate-300">Cam ölçülerinizi girin, alanı ve rulo sarfiyatını hemen görün.</p>
            </div>
            <Link href="/calculator" className="btn btn-primary w-full shrink-0 sm:w-auto">Hesaplayıcıyı aç</Link>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <SectionHeading eyebrow="Çalışmalar" title="Öncesi ve sonrası" />
        <PortfolioGrid items={portfolio.slice(0, 2)} />
        <div className="mt-8 text-center">
          <Link href="/portfolio" className="btn btn-outline">Tüm çalışmalar <Icon name="arrow" /></Link>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Merak edilenler" title="Sık sorulan sorular" />
          <Faq limit={4} />
          <p className="mt-6 text-center">
            <Link href="/faq" className="font-semibold text-sky-700 underline underline-offset-4">Tüm soruları görün</Link>
          </p>
        </div>
      </section>

      {areas.length > 0 && (
        <section className="container-page pt-14 text-center">
          <h2 className="text-xl font-bold">Hizmet verdiğimiz bölgeler</h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {areas.map((area) => (
              <li key={area} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium">{area}</li>
            ))}
          </ul>
        </section>
      )}

      <CallToAction />
    </>
  );
}
