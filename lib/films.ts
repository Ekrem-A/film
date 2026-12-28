import type { FilmStyle } from "./types";

export const FILMS: Record<
  FilmStyle,
  { name: string; note: string; privacy: number; heat: number; light: number; uv: number }
> = {
  mirror: {
    name: "Aynalı",
    note: "Gündüz dışarıdan ayna gibidir. Gece içeride ışık açıkken bu etki kaybolur.",
    privacy: 90,
    heat: 75,
    light: 25,
    uv: 99,
  },
  tint: {
    name: "Füme Güneş Kontrol",
    note: "Parlamayı ve ısıyı azaltır, görünümü koyulaştırır.",
    privacy: 60,
    heat: 55,
    light: 30,
    uv: 99,
  },
  frosted: {
    name: "Buzlu / Kumlama",
    note: "Gece ve gündüz görüşü kapatır, ışığı geçirmeye devam eder.",
    privacy: 95,
    heat: 20,
    light: 70,
    uv: 90,
  },
  striped: {
    name: "Şeritli Dekoratif",
    note: "Göz hizasında kısmi mahremiyet ve dekoratif görünüm sağlar.",
    privacy: 55,
    heat: 15,
    light: 80,
    uv: 85,
  },
  thermal: {
    name: "Isı Yalıtımlı",
    note: "Hafif bronz tonuyla ısı geçişini azaltır.",
    privacy: 25,
    heat: 65,
    light: 60,
    uv: 99,
  },
  clear: {
    name: "Şeffaf Güvenlik",
    note: "Görünümü değiştirmez; kırılmada cam parçalarını bir arada tutar.",
    privacy: 0,
    heat: 10,
    light: 88,
    uv: 98,
  },
};

export const FILM_STYLES = Object.keys(FILMS) as FilmStyle[];
