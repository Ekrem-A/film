"use server";

import { refresh, updateTag } from "next/cache";
import { RESOURCES, type Resource, type ResourceKey } from "../admin-resources";
import { requireAdmin } from "../auth";
import { SETTING_FIELDS } from "../constants";
import { r2PublicUrl } from "../r2";
import { mediaUrlPrefix } from "../supabase/env";
import { slugify } from "../utils";

export interface ActionResult {
  error?: string;
  ok?: boolean;
}

function getResource(key: ResourceKey): Resource {
  if (!Object.hasOwn(RESOURCES, key)) throw new Error("Geçersiz kaynak");
  return RESOURCES[key];
}

export async function saveRecord(
  key: ResourceKey,
  id: string | null,
  values: Record<string, string>,
): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const resource = getResource(key);
  const data: Record<string, unknown> = {};

  for (const field of resource.fields) {
    const raw = String(values[field.name] ?? "").trim();
    if (field.required && !raw) return { error: `"${field.label}" alanı zorunlu.` };

    if (field.type === "number") {
      const number = raw ? Number(raw.replace(",", ".")) : null;
      if (number !== null && (!Number.isFinite(number) || number < 0)) {
        return { error: `"${field.label}" geçerli bir sayı olmalı.` };
      }
      data[field.name] = field.name === "sort_order" ? Math.round(number ?? 0) : number;
    } else if (field.type === "list") {
      data[field.name] = raw.split("\n").map((line) => line.trim()).filter(Boolean);
    } else if (field.type === "select") {
      const options = field.options ?? [];
      data[field.name] = options.find((o) => o.value === raw)?.value ?? options[0]?.value ?? null;
    } else if (field.type === "image") {
      // Supabase adresleri, henüz R2'ye taşınmamış kayıtlar için kabul edilir.
      const isMedia = raw.startsWith(mediaUrlPrefix) || (r2PublicUrl !== "" && raw.startsWith(`${r2PublicUrl}/`));
      if (raw && !isMedia) return { error: "Görseli bu ekrandan yükleyin." };
      data[field.name] = raw || null;
    } else {
      data[field.name] = raw || null;
    }
  }

  if (resource.slugFrom) {
    data.slug = slugify(String(data.slug || data[resource.slugFrom]));
    if (!data.slug) return { error: "Sayfa adresi üretilemedi, elle yazın." };
  }

  const query = id
    ? supabase.from(resource.table).update(data).eq("id", id)
    : supabase.from(resource.table).insert(data);
  const { data: saved, error } = await query.select("id");

  if (error) {
    if (error.code === "23505") return { error: "Bu sayfa adresi zaten kullanılıyor." };
    return { error: `Kaydedilemedi: ${error.message}` };
  }
  if (!saved?.length) return { error: "Kayıt bulunamadı veya yetkiniz yok." };

  updateTag(resource.tag);
  return { ok: true };
}

export async function deleteRecord(key: ResourceKey, id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const resource = getResource(key);
  const { data, error } = await supabase.from(resource.table).delete().eq("id", id).select("id");
  if (error || !data?.length) return { error: `Silinemedi. ${error?.message ?? ""}` };

  updateTag(resource.tag);
  return { ok: true };
}

export async function saveSettings(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const rows = SETTING_FIELDS.map(({ key }) => ({
    key,
    value: String(formData.get(key) ?? "").trim().slice(0, 500),
  }));

  const instagram = rows.find((r) => r.key === "instagram")?.value;
  if (instagram && !instagram.startsWith("https://")) {
    return { error: "Instagram adresi https:// ile başlamalı." };
  }

  const { error } = await supabase.from("site_settings").upsert(rows);
  if (error) return { error: `Kaydedilemedi: ${error.message}` };

  updateTag("settings");
  return { ok: true };
}

export async function setMessageStatus(id: string, status: "new" | "responded") {
  const { supabase } = await requireAdmin();
  await supabase
    .from("contact_messages")
    .update({ status: status === "responded" ? "responded" : "new" })
    .eq("id", id);
  refresh();
}

export async function deleteMessage(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("contact_messages").delete().eq("id", id);
  refresh();
}
