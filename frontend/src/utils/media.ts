import { API_BASE_URL } from "@/config/api";

/** Convertit un chemin d'upload en URL utilisable, sans modifier les URL web ou data. */
export function resolveMediaUrl(url: string): string {
  if (/^(https?:|data:)/i.test(url)) return url;
  const origin = API_BASE_URL.replace(/\/api$/, "");
  return `${origin}${url.startsWith("/") ? "" : "/"}${url}`;
}
