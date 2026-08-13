import { API_BASE_URL } from "@/config/api";

export interface ContactFormData {
  nom: string;
  email: string;
  sujet?: string;
  message: string;
}

/**
 * Envoie le message du formulaire de contact.
 * Route publique côté backend : pas de token requis.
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