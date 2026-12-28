import { SettingsForm } from "@/components/admin/settings-form";
import { AdminHeading, DatabaseError } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { DEFAULT_SETTINGS, type SettingKey, type SiteSettings } from "@/lib/constants";

export default async function SettingsPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("site_settings").select("key,value");
  const settings: SiteSettings = { ...DEFAULT_SETTINGS };
  for (const { key, value } of data ?? []) {
    if (key in settings && value !== null) settings[key as SettingKey] = value;
  }

  return (
    <>
      <AdminHeading title="Ayarlar" text="İşletme bilgileri sitenin tamamında kullanılır." />
      {error ? <DatabaseError message={error.message} /> : <SettingsForm settings={settings} />}
    </>
  );
}
