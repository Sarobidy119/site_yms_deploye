import { API_BASE_URL } from "./api";

/**
 * Wrapper autour de fetch qui ajoute automatiquement :
 * - l'URL de base de l'API
 * - le header Content-Type JSON
 * - le token JWT admin s'il est présent (Authorization: Bearer ...)
 * Lance une erreur si la réponse n'est pas OK, avec le message du backend.
 */
export async function apiClient<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("yms_admin_token");

  const headers: HeadersInit = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  // Réponse 204 (No Content), typique du DELETE : rien à parser
  if (response.status === 204) {
    return undefined as T;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.message || "Une erreur est survenue.";
    throw new Error(message);
  }

  return data as T;
}

/**
 * Variante pour l'upload de fichiers (FormData), sans Content-Type manuel
 * (le navigateur le définit automatiquement avec la bonne boundary multipart).
 */
export async function apiUpload<T = unknown>(path: string, formData: FormData): Promise<T> {
  const token = localStorage.getItem("yms_admin_token");

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: formData,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "Erreur lors de l'upload.");
  }

  return data as T;
}