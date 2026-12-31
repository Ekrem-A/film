export const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// Sıkıştırılmadan önceki dosya için sınır.
export const MAX_SOURCE_BYTES = 30 * 1024 * 1024;
