"use server";

import { RESOURCES, type ResourceKey } from "../admin-resources";
import { requireAdmin } from "../auth";
import { IMAGE_TYPES, MAX_IMAGE_BYTES } from "../media";
import { isR2Configured, presignUpload } from "../r2";

export async function createUpload(folder: ResourceKey, contentType: string, size: number) {
  await requireAdmin();

  if (!isR2Configured) return { error: "Cloudflare R2 ayarları eksik (.env içindeki R2_* değişkenleri)." };
  if (!Object.hasOwn(RESOURCES, folder)) return { error: "Geçersiz kaynak." };
  if (!Object.hasOwn(IMAGE_TYPES, contentType)) return { error: "JPG, PNG, WEBP veya AVIF yükleyin." };
  if (!Number.isInteger(size) || size <= 0 || size > MAX_IMAGE_BYTES) {
    return { error: "Görsel 5 MB'dan küçük olmalı." };
  }

  const key = `${folder}/${crypto.randomUUID()}.${IMAGE_TYPES[contentType]}`;
  return presignUpload(key, contentType, size);
}
