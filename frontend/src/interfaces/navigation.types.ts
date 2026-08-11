/**
 * Contrat pour un élément de navigation.
 * Le Navbar/Footer consomme cette interface plutôt qu'une
 * structure de données concrète (Dependency Inversion Principle).
 * Ajouter une page = ajouter une entrée dans la config, sans
 * modifier le composant Navbar/Footer (Open/Closed Principle).
 */
export interface NavItem {
  /** Libellé affiché dans le menu */
  label: string;
  /** Chemin de la route (react-router) */
  path: string;
  /** Icône associée au lien dans la barre de navigation. */
  icon: NavIconName;
}

export type NavIconName =
  | "home"
  | "about"
  | "services"
  | "opportunity"
  | "formation"
  | "event"
  | "partners"
  | "contact";

export interface FooterLinkGroup {
  /** Titre de la colonne (ex: "Liens rapides") */
  title: string;
  links: NavItem[];
}

export interface SocialLink {
  label: string;
  url: string;
  /** Nom de l'icône (voir components/icons) */
  icon: "facebook" | "instagram" | "youtube" | "tiktok";
}
