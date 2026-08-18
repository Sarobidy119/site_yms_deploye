export interface ContactEntry {
  icon: "pin" | "phone" | "mail";
  label: string;
  href?: string;
}

/** Coordonnées affichées dans le footer (à remplacer par les vraies infos YMS) */
export const CONTACT_INFO: ContactEntry[] = [
  { icon: "pin", label: "Fianarantsoa, Madagascar" },
  { icon: "phone", label: "038 53 283 61", href: "tel:+261385328361" },
  { icon: "phone", label: "033 70 191 77", href: "tel:+261337019177" },
  { icon: "mail", label: "youthmalagasyserviceyms@gmail.com", href: "mailto:youthmalagasyserviceyms@gmail.com" },
];

/** Coordonnées géographiques utilisées pour la mini-carte (Antananarivo) */
export const MAP_COORDINATES = { lat: -21.4667, lng: 47.1167 };
