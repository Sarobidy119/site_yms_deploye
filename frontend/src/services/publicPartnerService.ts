import { API_BASE_URL } from "@/config/api";
import type { GroupedPartners, PublicBecomePartner } from "@/interfaces/publicPartner.types";

/**
 * Appels API publics — pas de token requis, contrairement à apiClient
 * utilisé côté Admin.
 */
export async function fetchPublicPartners(): Promise<GroupedPartners> {
  const response = await fetch(`${API_BASE_URL}/partners`);
  if (!response.ok) throw new Error("Erreur lors du chargement des partenaires.");
  return response.json();
}

export async function fetchPublicBecomePartner(): Promise<PublicBecomePartner | null> {
  const response = await fetch(`${API_BASE_URL}/become-partner`);
  if (!response.ok) throw new Error("Erreur lors du chargement du contenu.");
  return response.json();
}