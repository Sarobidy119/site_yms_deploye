import type { FooterLinkGroup, NavItem, SocialLink } from "@/interfaces/navigation.types";

/**
 * Liens du menu principal (Navbar).
 * Correspond aux pages listées dans le backlog du projet :
 * Accueil, À propos, Services, Opportunité, Formation, Événement,
 * Partenaires, Contact. La page d'administration n'est volontairement
 * pas exposée dans le menu public.
 */
export const MAIN_NAV_LINKS: NavItem[] = [
  { label: "Accueil", path: "/", icon: "home" },
  { label: "À propos", path: "/a-propos", icon: "about" },
  { label: "Services", path: "/services", icon: "services" },
  { label: "Opportunité", path: "/opportunite", icon: "opportunity" },
  { label: "Formation", path: "/formation", icon: "formation" },
  { label: "Événement", path: "/evenement", icon: "event" },
  { label: "Partenaires", path: "/partenaires", icon: "partners" },
  { label: "Contact", path: "/contact", icon: "contact" },
];

/** Liens sociaux — icônes colorées en or pour correspondre à la charte YMS */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Facebook — Youth Malagasy Service", url: "https://www.facebook.com/profile.php?id=100088163666603", icon: "facebook" },
  { label: "Instagram — @youthmalagasyservice", url: "https://www.instagram.com/youthmalagasyservice/", icon: "instagram" },
  { label: "TikTok — @YmsService", url: "https://www.tiktok.com/@ton_compte", icon: "tiktok" },
];

/** Colonnes du footer */
export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Liens rapides",
    links: [
      { label: "Accueil", path: "/", icon: "home" },
      { label: "À propos", path: "/a-propos", icon: "about" },
      { label: "Partenaires", path: "/partenaires", icon: "partners" },
      { label: "Contact", path: "/contact", icon: "contact" },
    ],
  },
  {
    title: "Nos activités",
    links: [
      { label: "Services", path: "/services", icon: "services" },
      { label: "Opportunité", path: "/opportunite", icon: "opportunity" },
      { label: "Formation", path: "/formation", icon: "formation" },
      { label: "Événement", path: "/evenement", icon: "event" },
    ],
  },
];
