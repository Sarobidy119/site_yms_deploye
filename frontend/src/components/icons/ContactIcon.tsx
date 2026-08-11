interface ContactIconProps {
  icon: "pin" | "phone" | "mail";
}

/**
 * Icônes minimalistes pour la liste de contacts.
 * `currentColor` : elles héritent automatiquement de l'or de la charte.
 */
export function ContactIcon({ icon }: ContactIconProps) {
  switch (icon) {
    case "pin":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
          <circle cx="12" cy="10" r="2.3" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M6.5 3.5h2.6l1.4 4.2-2 1.6a12 12 0 0 0 5.7 5.7l1.6-2 4.2 1.4v2.6c0 1-.8 1.8-1.8 1.7A16.5 16.5 0 0 1 4.8 5.3c-.1-1 .7-1.8 1.7-1.8Z" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="M4.5 7 12 12.5 19.5 7" />
        </svg>
      );
  }
}
