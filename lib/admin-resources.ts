import { FILMS, FILM_STYLES } from "./films";

export interface Field {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "list" | "select" | "image";
  required?: boolean;
  help?: string;
  rows?: number;
  options?: { value: string; label: string }[];
}

export interface Resource {
  table: string;
  tag: string;
  title: string;
  singular: string;
  titleField: string;
  imageField: string;
  slugFrom?: string;
  fields: Field[];
}

export const RESOURCES = {
  services: {
    table: "services",
    tag: "services",
    title: "Hizmetler",
    singular: "hizmet",
    titleField: "name",
    imageField: "image_url",
    slugFrom: "name",
    fields: [
      { name: "name", label: "Hizmet adı", type: "text", required: true },
      { name: "slug", label: "Sayfa adresi", type: "text", help: "Boş bırakırsanız addan üretilir." },
      { name: "short_description", label: "Kısa açıklama", type: "textarea", rows: 2 },
      { name: "description", label: "Detaylı açıklama", type: "textarea", rows: 8 },
      { name: "features", label: "Öne çıkan özellikler", type: "list", help: "Her satıra bir özellik." },
      { name: "price_base", label: "m² fiyatı (TL, KDV hariç)", type: "number", help: "Boşsa hesaplayıcı fiyat göstermez." },
      {
        name: "film_style",
        label: "Film görünümü",
        type: "select",
        help: "Görsel yüklenmezse bu görünüm çizilir.",
        options: FILM_STYLES.map((value) => ({ value, label: FILMS[value].name })),
      },
      { name: "image_url", label: "Görsel", type: "image" },
      { name: "sort_order", label: "Sıra", type: "number" },
    ],
  },
  blog: {
    table: "blog_posts",
    tag: "blog",
    title: "Blog Yazıları",
    singular: "yazı",
    titleField: "title",
    imageField: "featured_image_url",
    slugFrom: "title",
    fields: [
      { name: "title", label: "Başlık", type: "text", required: true },
      { name: "slug", label: "Sayfa adresi", type: "text", help: "Boş bırakırsanız başlıktan üretilir." },
      {
        name: "status",
        label: "Durum",
        type: "select",
        options: [
          { value: "draft", label: "Taslak" },
          { value: "published", label: "Yayında" },
        ],
      },
      { name: "excerpt", label: "Özet", type: "textarea", rows: 2 },
      { name: "content", label: "İçerik", type: "textarea", rows: 14, help: "Ara başlık için satır başına ## , madde için - yazın." },
      { name: "featured_image_url", label: "Kapak görseli", type: "image" },
      { name: "author", label: "Yazar", type: "text" },
    ],
  },
  portfolio: {
    table: "portfolio_items",
    tag: "portfolio",
    title: "Çalışmalar",
    singular: "çalışma",
    titleField: "title",
    imageField: "after_image_url",
    fields: [
      { name: "title", label: "Başlık", type: "text", required: true },
      { name: "service_type", label: "Film türü", type: "text" },
      { name: "description", label: "Açıklama", type: "textarea", rows: 3 },
      { name: "before_image_url", label: "Öncesi görseli", type: "image", help: "Aynı açıdan çekilmiş iki fotoğraf en iyi sonucu verir." },
      { name: "after_image_url", label: "Sonrası görseli", type: "image", required: true },
    ],
  },
} satisfies Record<string, Resource>;

export type ResourceKey = keyof typeof RESOURCES;
