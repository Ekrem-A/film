// Supabase Storage'daki görselleri R2'ye kopyalar ve veritabanındaki adresleri günceller.
// Çalıştırma: node --env-file=.env.local scripts/r2-migrate.mjs
// Supabase'deki dosyalar silinmez; tekrar çalıştırmak güvenlidir.
import { createClient } from "@supabase/supabase-js";
import { AwsClient } from "aws4fetch";

const missing = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "R2_ACCOUNT_ID",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_BUCKET",
  "R2_PUBLIC_URL",
].filter((name) => !process.env[name]);

if (missing.length) {
  console.error(`Eksik ortam değişkeni: ${missing.join(", ")}`);
  process.exit(1);
}

const env = process.env;
const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL.replace(/\/$/, "");
const oldPrefix = `${supabaseUrl}/storage/v1/object/public/media/`;
const publicUrl = env.R2_PUBLIC_URL.replace(/\/$/, "");
const endpoint = `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${env.R2_BUCKET}`;

const db = createClient(supabaseUrl, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const r2 = new AwsClient({
  accessKeyId: env.R2_ACCESS_KEY_ID,
  secretAccessKey: env.R2_SECRET_ACCESS_KEY,
  service: "s3",
  region: "auto",
});

const COLUMNS = {
  services: ["image_url"],
  blog_posts: ["featured_image_url"],
  portfolio_items: ["before_image_url", "after_image_url"],
};

async function copy(url) {
  const key = url.slice(oldPrefix.length);
  const source = await fetch(url);
  if (!source.ok) throw new Error(`Supabase'den indirilemedi (${source.status}): ${url}`);

  const upload = await r2.fetch(`${endpoint}/${key}`, {
    method: "PUT",
    headers: {
      "content-type": source.headers.get("content-type"),
      "cache-control": "public, max-age=31536000, immutable",
    },
    body: await source.arrayBuffer(),
  });
  if (!upload.ok) throw new Error(`R2'ye yüklenemedi (${upload.status}): ${await upload.text()}`);

  const newUrl = `${publicUrl}/${key}`;
  const check = await fetch(newUrl, { method: "HEAD" });
  if (!check.ok) throw new Error(`Herkese açık adres çalışmıyor (${check.status}): ${newUrl}`);
  return newUrl;
}

let moved = 0;
for (const [table, columns] of Object.entries(COLUMNS)) {
  const { data, error } = await db.from(table).select(["id", ...columns].join(","));
  if (error) throw new Error(`${table} okunamadı: ${error.message}`);

  for (const row of data) {
    for (const column of columns) {
      if (!row[column]?.startsWith(oldPrefix)) continue;
      const newUrl = await copy(row[column]);
      const { error: updateError } = await db.from(table).update({ [column]: newUrl }).eq("id", row.id);
      if (updateError) throw new Error(`${table} güncellenemedi: ${updateError.message}`);
      moved += 1;
      console.log(`${table}.${column} -> ${newUrl}`);
    }
  }
}

console.log(`Bitti. ${moved} görsel taşındı.`);
