import { cacheLife, cacheTag } from "next/cache";
import { DEFAULT_SETTINGS, type SettingKey, type SiteSettings } from "./constants";
import defaults from "./default-content.json";
import { isSupabaseConfigured } from "./supabase/env";
import { createPublicClient } from "./supabase/public";
import type { BlogPost, PortfolioItem, Service } from "./types";

type Client = ReturnType<typeof createPublicClient>;

async function readRows<T>(
  query: (client: Client) => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Promise<T[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await query(createPublicClient());
  if (error) console.warn("Supabase okuma hatası:", error.message);
  return (data as T[] | null) ?? [];
}

// Tablo boşsa (kurulum öncesi) site örnek içerikle gösterilir.
export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  const rows = await readRows<Service>((c) =>
    c.from("services").select("*").order("sort_order").order("name"),
  );
  if (rows.length) return rows;
  return defaults.services.map((s) => ({
    ...s,
    id: s.slug,
    price_base: null,
    image_url: null,
    film_style: s.film_style as Service["film_style"],
  }));
}

export async function getPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("blog");

  const rows = await readRows<BlogPost>((c) =>
    c
      .from("blog_posts")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false }),
  );
  if (rows.length) return rows;
  return defaults.posts.map((p) => ({
    ...p,
    id: p.slug,
    featured_image_url: null,
    author: null,
    status: "published" as const,
    created_at: null,
  }));
}

export async function getPortfolio(): Promise<PortfolioItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("portfolio");

  return readRows<PortfolioItem>((c) =>
    c.from("portfolio_items").select("*").order("created_at", { ascending: false }),
  );
}

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag("settings");

  const rows = await readRows<{ key: string; value: string | null }>((c) =>
    c.from("site_settings").select("key,value"),
  );
  const settings: SiteSettings = { ...DEFAULT_SETTINGS };
  for (const { key, value } of rows) {
    if (key in settings && value !== null) settings[key as SettingKey] = value;
  }
  return settings;
}
