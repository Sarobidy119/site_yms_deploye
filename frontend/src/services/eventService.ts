import { apiClient, apiUpload } from "@/config/apiClient";
import type { EventItem, EventFormData } from "@/interfaces/event.types";

export function fetchEvents(): Promise<EventItem[]> {
  return apiClient<EventItem[]>("/admin/events");
}

export function fetchPublicEvents(): Promise<EventItem[]> {
  return apiClient<EventItem[]>("/events");
}

export function createEvent(data: EventFormData): Promise<EventItem> {
  return apiClient<EventItem>("/admin/events", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateEvent(id: number, data: EventFormData): Promise<EventItem> {
  return apiClient<EventItem>(`/admin/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function togglePublishEvent(id: number, publie: boolean): Promise<EventItem> {
  return apiClient<EventItem>(`/admin/events/${id}/publish`, {
    method: "PATCH",
    body: JSON.stringify({ publie }),
  });
}

export function deleteEvent(id: number): Promise<void> {
  return apiClient<void>(`/admin/events/${id}`, { method: "DELETE" });
}

export async function uploadEventImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-image", formData);
  return media.url;
}
