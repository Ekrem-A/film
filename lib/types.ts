export type FilmStyle = "mirror" | "tint" | "frosted" | "striped" | "thermal" | "clear";

export interface Service {
  id: string;
  name: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  features: string[] | null;
  price_base: number | null;
  film_style: FilmStyle | null;
  image_url: string | null;
  sort_order: number | null;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  featured_image_url: string | null;
  author: string | null;
  status: "draft" | "published";
  created_at: string | null;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string | null;
  service_type: string | null;
  before_image_url: string | null;
  after_image_url: string | null;
}

export interface ContactMessage {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  message: string | null;
  service_interested: string | null;
  status: string;
  created_at: string;
}
