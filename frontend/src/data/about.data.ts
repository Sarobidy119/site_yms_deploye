import team01 from "@/assets/team/team-01.webp";
import team02 from "@/assets/team/team-02.webp";
import team03 from "@/assets/team/team-03.webp";
import team04 from "@/assets/team/team-04.webp";
import team05 from "@/assets/team/team-05.webp";
import team06 from "@/assets/team/team-06.webp";
import team07 from "@/assets/team/team-07.webp";
import team08 from "@/assets/team/team-08.webp";
import team09 from "@/assets/team/team-09.webp";
import team10 from "@/assets/team/team-10.webp";
export interface StaticAboutData {
  titre: string;
  description: string;  
  mission: string;
  vision: string;
  valeurs: string;
}

export interface StaticTeamMember {
  id: number;
  nom: string;
  prenom: string;
  poste: string;
  photo: string;
  linkedin?: string | null;
  bio?: string | null;
}

export const STATIC_ABOUT_DATA: StaticAboutData = {
  titre: "À propos de Youth Malagasy Service",
  description:
    "Youth Malagasy Service, communément désignée sous le sigle YMS, est une startup malagasy spécialisée dans la révélation, la valorisation et l'accompagnement des jeunes talents. Fondée sur la conviction que chaque jeune possède un potentiel unique, YMS s'est donnée pour mission de transformer ces talents bruts en compétences professionnelles concrètes et en opportunités d'insertion réelle. Notre entreprise s'inscrit dans l'écosystème malagasy comme un acteur de changement, un pont entre l'aspiration des jeunes et les besoins réels du marché. Nous ne nous contentons pas de détecter des talents : nous les formons, les coachons, les mettons en situation professionnelle et les accompagnons dans leur trajectoire de croissance personnelle et professionnelle.",
  mission:
    "Youth Malagasy Service a pour mission de révéler, développer et accompagner les jeunes talents malagasys. Cette mission se décline en sept axes d'action concrets et mesurables :\n• ▸ Identifier les talents : détecter les potentialités artistiques et professionnelles dans tous les milieux\n• ▸ Développer les compétences : offrir des formations de qualité adaptées aux besoins du marché\n• ▸ Former les jeunes : transmettre les savoir-faire techniques, artistiques et comportementaux\n• ▸ Créer des opportunités professionnelles : connecter les talents avec des employeurs et des projets\n• ▸ Organiser des projets innovants : concevoir des événements et des expériences valorisantes\n• ▸ Favoriser l'insertion professionnelle : accompagner chaque jeune vers une activité rémunératrice et épanouissante\n• ▸ Valoriser la jeunesse malagasy : faire reconnaître la richesse et la créativité de nos jeunes sur la scène nationale et internationale",
  vision:
    "Devenir la référence nationale dans la découverte, l'accompagnement et la valorisation des jeunes talents à Madagascar, tout en contribuant au développement d'une jeunesse créative, responsable et ambitieuse. Cette vision se déploie sur trois horizons complémentaires. À court terme, YMS vise à établir sa crédibilité sur le marché malagasy en livrant des services irréprochables et en construisant une réputation solide. À moyen terme, notre ambition est de structurer un écosystème complet où la détection, la formation, le placement et le suivi des talents s'articulent de manière fluide. À long terme, YMS aspire à devenir un modèle réplicable dans d’autres régions du pays, portant la voix de la jeunesse malagasy bien au-delà de nos frontières.",
  valeurs:
    "Les valeurs de YMS ne sont pas de simples mots affichés sur un mur. Elles sont le ciment de notre culture d'entreprise, le filtre par lequel nous prenons nos décisions, et le standard contre lequel nous évaluons nos actions. Chaque membre de l'équipe, chaque stagiaire, chaque partenaire est invité à les incarner au quotidien.\nProfessionnalisme\nNous exigeons l'excellence dans chaque détail, de la première impression au suivi final.\nRespect\nNous traitons chaque personne avec dignité, quelle que soit son expérience ou son statut.\nDiscipline\nNous croyons que la créativité sans rigueur ne vaut rien. La discipline est le moteur de l'excellence.\nCréativité\nNous encourageons l'expression personnelle et l'innovation dans chaque projet.\nInnovation\nNous remettons en question les méthodes dépassées pour inventer de meilleures solutions.\nEsprit d'équipe\nNous réussissons ensemble. La collaboration prime sur l'individualisme.\nResponsabilité\nChacun assume ses engagements et ses impacts sur l'ensemble de l'organisation.\nExcellence\nNous ne visons pas la moyenne. Nous visons l'exceptionnel, même dans les tâches modestes.\nDéveloppement humain\nNotre métier est l'humain. Chaque décision doit contribuer à l'épanouissement de nos talents.",
};

export const STATIC_TEAM_MEMBERS: StaticTeamMember[] = [
  {
    id: 1,
    prenom: "Lone",
    nom: "HERIMANANA ADOLPHESON",
    poste: "Directeur Général",
    photo: team01,
  },
  {
    id: 2,
    prenom: "Andry Tendry",
    nom: "RASOLONDRAIBE",
    poste: "Responsable des Ressources Humaines",
    photo: team02,
  },
   {
    id: 3,
    prenom: "Lovatiana Fabruene",
    nom: "RAHARIMALALA",
    poste: "Secrétaire Générale",
    photo: team08,
  },
  {
    id: 4,
    prenom: "Elanodie Rupha",
    nom: "VOLO",
    poste: "Community Manager",
    photo: team03,
  },
  {
    id: 5,
    prenom: "Natacha",
    nom: "RAZAFINDRAVOLANAIMANGA",
    poste: "Communication & Relations Établissements",
    photo: team04,
  },
  {
    id: 6,
    prenom: "Sarobidy",
    nom: "FANANTENANA",
    poste: "Informaticien · Suivi de projet",
    photo: team05,
  },
  {
    id: 7,
    prenom: "Laurenne",
    nom: "MARIELLE",
    poste: "Responsable Partenariat",
    photo: team06,
  },
  {
    id: 8,
    prenom: "Rova Sarobidy Lucia",
    nom: "RANDRIAMANANTENA",
    poste: "Responsable Partenariat",
    photo: team10,
  },
  {
    id: 9,
    prenom: "Sarobidy",
    nom: "ANDRIANTENAINA",
    poste: "Responsable Logistique",
    photo: team07,
  },
 
  {
    id: 10,
    prenom: "Lucien Barson",
    nom: "ANDRIANIRINA",
    poste: "Designeur Graphique",
    photo: team09,
  },

  
];
