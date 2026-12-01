import partnerMjsLogo from "@/assets/partner-mjs.webp";
import type {
  GroupedPartners,
  PublicBecomePartner,
  PublicPartner,
} from "@/interfaces/publicPartner.types";

export const STATIC_PARTNERS: PublicPartner[] = [
  {
    id: 1,
    nom: "Ministère de la jeunesse et des Sports",
    categorie: "ENTREPRISE",
    description: null,
    logo: partnerMjsLogo,
    siteWeb: "https://www.mjs.gov.mg/",
  },
  {
    id: 2,
    nom: "Alliance Française Fianarantsoa",
    categorie: "INSTITUTIONNEL",
    description:
      "C'est l'un des centres culturels et linguistiques les plus dynamiques et fréquentés de la région Haute Matsiatra. Créée en 1971, elle s'impose comme un véritable carrefour d'échanges artistiques et éducatifs.",
    logo: null,
    siteWeb: "https://www.alliancefr.mg/",
  },
  {
    id: 3,
    nom: "Maison de la Culture Fianarantsoa",
    categorie: "EDUCATIF",
    description:
      'La Maison de la Communication et de la Culture de Fianarantsoa, baptisée "Banja", est un complexe culturel moderne de deux étages conçu pour dynamiser la vie artistique et médiatique de la région Haute Matsiatra.',
    logo: null,
    siteWeb: null,
  },
  {
    id: 4,
    nom: "Office Régional du Tourisme (ORTNY)",
    categorie: "INSTITUTIONNEL",
    description: null,
    logo: null,
    siteWeb: null,
  },
];

export const STATIC_GROUPED_PARTNERS: GroupedPartners = {
  tous: STATIC_PARTNERS,
  entreprise: STATIC_PARTNERS.filter((p) => p.categorie === "ENTREPRISE"),
  institutionnel: STATIC_PARTNERS.filter((p) => p.categorie === "INSTITUTIONNEL"),
  educatif: STATIC_PARTNERS.filter((p) => p.categorie === "EDUCATIF"),
};

export const STATIC_BECOME_PARTNER: PublicBecomePartner = {
  titre: "Devenez partenaire de Youth Malagasy Service",
  description:
    "Rejoignez-nous dans notre mission d'accompagnement de la jeunesse malgache.",
  boutonTexte: "Devenir partenaire",
  boutonLien: "/contact",
};
