/**
 * Contrat de données pour un événement.
 * Reprend les champs du cahier des charges (section « 6. Gestion
 * Événements ») : Nom, Description, Date, Heure, Lieu, Image, Vidéo,
 * Lien d'inscription.
 */
export interface EventItem {
  id: string;
  nom: string;
  description: string;
  /** Date ISO (AAAA-MM-JJ) — facilite le tri et le filtre à venir/passé. */
  date: string;
  heure: string;
  lieu: string;
  image: string;
  categorie: string;
  /** Statut de publication piloté par l'admin. */
  publie: boolean;
  /** Lien YouTube / Vimeo (le serveur ne stocke qu'un lien, jamais le fichier vidéo). */
  video?: string;
  lienInscription?: string;
}

export type StatutEvenement = "a-venir" | "passe";
