/**
 * Contrat de données pour une formation.
 * Reprend exactement les champs listés dans le cahier des charges
 * (section « 5. Gestion Formations ») afin que la page publique et
 * le futur formulaire d'administration partagent la même forme.
 */
export type NiveauFormation = "Débutant" | "Intermédiaire" | "Avancé" | "Tous niveaux";

export interface Formation {
  id: string;
  titre: string;
  description: string;
  image: string;
  categorie: string;
  /**
   * Points forts / contenu du programme, affichés en liste à puces.
   * C'est la forme sous laquelle les formations actuelles ont été
   * fournies (ex : « Mannequinat professionnel », « Défilé & posture »…).
   */
  pointsForts?: string[];
  /** Durée, niveau et formateur restent optionnels : à compléter dès
   * que ces informations sont communiquées ou saisies par l'admin. */
  duree?: string;
  niveau?: NiveauFormation;
  formateur?: string;
  /** Statut de publication piloté par l'admin (« Publier / Dépublier »). */
  publiee: boolean;
  /** Période indicative de la prochaine session, affichée sur la carte. */
  prochaineSession?: string;
  /** Nombre de places encore disponibles, si l'info est communiquée. */
  placesDisponibles?: number;
}
