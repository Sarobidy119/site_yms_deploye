import { apiClient, apiUpload } from "@/config/apiClient";
import type { Hero, HeroFormData } from "@/interfaces/hero.types";

export function fetchHero(): Promise<Hero> {
  return apiClient<Hero>("/admin/hero");
}

export function updateHero(data: HeroFormData): Promise<Hero> {
  return apiClient<Hero>("/admin/hero", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function uploadHeroImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-image", formData);
  return media.url;
}

export async function uploadHeroVideo(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("video", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-video", formData);
  return media.url;
}

export async function addHeroYoutubeVideo(url: string): Promise<string> {
  const media = await apiClient<{ url: string }>("/admin/media/add-youtube", {
    method: "POST",
    body: JSON.stringify({ url }),
  });
  return media.url;
}