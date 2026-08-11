import type { SocialLink } from "@/interfaces/navigation.types";

interface SocialIconProps {
  icon: SocialLink["icon"];
}

/**
 * Icônes SVG minimalistes en `currentColor` : la couleur est héritée
 * du parent (le or de la charte YMS), pas codée en dur dans le SVG.
 * Un seul composant, une seule responsabilité : rendre l'icône demandée.
 */
export function SocialIcon({ icon }: SocialIconProps) {
  switch (icon) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.5c0-.9.25-1.5 1.55-1.5H16.5V4.3C16.2 4.26 15.2 4.17 14 4.17c-2.4 0-4 1.46-4 4.15V10.5H7.5v3H10V21h3.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <rect x="2.5" y="6" width="19" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M14.5 3h2.1c.2 1.6 1.4 2.9 3 3.2v2.2c-1.1 0-2.2-.3-3.1-.9v6.1c0 3-2.4 5.4-5.4 5.4S5.7 16.6 5.7 13.6c0-2.8 2.2-5.1 4.9-5.4v2.3c-1.4.3-2.5 1.5-2.5 3.1 0 1.7 1.4 3.1 3.1 3.1s3.1-1.4 3.1-3.1V3Z" />
        </svg>
      );
  }
}
