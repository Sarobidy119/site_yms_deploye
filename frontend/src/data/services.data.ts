import type { Service } from "@/interfaces/service.types";
import serviceTournage from "@/assets/service-tournage.webp";
import serviceMontage from "@/assets/service-montage.webp";
import serviceAudio from "@/assets/service-audio.webp";
import serviceDesign from "@/assets/service-design.webp";

export const STATIC_SERVICES: Service[] = [
  {
    id: 9,
    titre: "Création & Production audiovisuelle",
    type: "Vidéographie",
    description:
      "Nous réalisons des vidéos captivantes, de la préparation au tournage, pour donner du mouvement et de l’impact à votre communication.",
    description1: "Profils sélectionnés selon votre besoin",
    description2: "Accompagnement par notre équipe",
    description3: "Prestation adaptée à votre projet",
    image: serviceTournage,
    icone: null,
    ordre: 9,
    statut: true,
    createdAt: "2026-08-18T08:00:56.177Z",
    updatedAt: "2026-08-18T08:00:56.177Z",
  },
  {
    id: 2,
    titre: "Création & Production audiovisuelle",
    type: "Montage vidéo",
    description:
      "Un montage rythmé et précis pour transformer vos images en un récit clair, esthétique et prêt à diffuser.",
    description1: "Profils sélectionnés selon votre besoin",
    description2: "Accompagnement par notre équipe",
    description3: "Prestation adaptée à votre projet",
    image: serviceMontage,
    icone: null,
    ordre: 10,
    statut: true,
    createdAt: "2026-08-18T08:00:56.177Z",
    updatedAt: "2026-08-18T08:00:56.177Z",
  },
  {
    id: 11,
    titre: "Création & Production audiovisuelle",
    type: "Voix-off",
    description:
      "Des voix adaptées à votre univers pour porter vos messages, habiller vos vidéos et créer une connexion immédiate avec votre audience.",
    description1: "Profils sélectionnés selon votre besoin",
    description2: "Accompagnement par notre équipe",
    description3: "Prestation adaptée à votre projet",
    image: serviceAudio,
    icone: null,
    ordre: 11,
    statut: true,
    createdAt: "2026-08-18T08:00:56.177Z",
    updatedAt: "2026-08-18T08:00:56.177Z",
  },
  {
    id: 8,
    titre: "Création & Production audiovisuelle",
    type: "Graphisme",
    description:
      "Nous créons des visuels cohérents et mémorables pour donner une identité forte à vos supports de communication.",
    description1: "Profils sélectionnés selon votre besoin",
    description2: "Accompagnement par notre équipe",
    description3: "Prestation adaptée à votre projet",
    image: serviceDesign,
    icone: null,
    ordre: 12,
    statut: true,
    createdAt: "2026-08-18T08:00:56.177Z",
    updatedAt: "2026-08-18T08:00:56.177Z",
  },
];
