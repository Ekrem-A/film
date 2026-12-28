import { FloatingActions, Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { getSettings } from "@/lib/data";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <Header siteName={settings.site_name} phone={settings.phone} />
      <main>{children}</main>
      <Footer settings={settings} />
      <FloatingActions settings={settings} />
    </>
  );
}
