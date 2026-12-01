import { API_BASE_URL } from "@/config/api";
import { apiClient } from "@/config/apiClient";
import type {
  ContactMessageItem,
  ContactMessageStatus,
} from "@/interfaces/contactMessage.types";

export interface ContactFormData {
  nom: string;
  email: string;
  sujet?: string;
  message: string;
}

/**
 * Envoie le message du formulaire de contact (route publique).
 */
export async function sendContactMessage(
  data: ContactFormData
): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(result?.message || "Erreur lors de l'envoi du message.");
  }

  return result;
}

export function fetchContactMessages(): Promise<ContactMessageItem[]> {
  return apiClient<ContactMessageItem[]>("/admin/contacts");
}

export function updateContactMessageStatus(
  id: number,
  statut: ContactMessageStatus
): Promise<ContactMessageItem> {
  return apiClient<ContactMessageItem>(`/admin/contacts/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ statut }),
  });
}

export function deleteContactMessage(id: number): Promise<void> {
  return apiClient<void>(`/admin/contacts/${id}`, {
    method: "DELETE",
  });
}
