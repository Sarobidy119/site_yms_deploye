import { API_BASE_URL } from "@/config/api";
import { apiClient } from "@/config/apiClient";
import type {
  EventRegistrationItem,
  EventRegistrationResponse,
  RegistrationStatus,
} from "@/interfaces/eventRegistration.types";

/**
 * Envoie une inscription en ligne à un événement YMS (route publique, multipart/form-data).
 */
export async function submitEventRegistration(
  formData: FormData
): Promise<EventRegistrationResponse> {
  const response = await fetch(`${API_BASE_URL}/event-registrations`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "Erreur lors de l'envoi de votre inscription.");
  }

  return data as EventRegistrationResponse;
}

export function fetchEventRegistrations(): Promise<EventRegistrationItem[]> {
  return apiClient<EventRegistrationItem[]>("/admin/event-registrations");
}

export function updateEventRegistrationStatus(
  id: number,
  statut: RegistrationStatus
): Promise<EventRegistrationItem> {
  return apiClient<EventRegistrationItem>(`/admin/event-registrations/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ statut }),
  });
}

export function deleteEventRegistration(id: number): Promise<void> {
  return apiClient<void>(`/admin/event-registrations/${id}`, {
    method: "DELETE",
  });
}
