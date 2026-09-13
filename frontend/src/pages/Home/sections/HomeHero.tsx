import heroImage from '@/assets/home-about-bg.jpg';
import './HomeHero.css';

export interface HeroData {
  id?: number;
  titre: string;
  sousTitre?: string | null;
  mediaType: 'IMAGE' | 'VIDEO_UPLOAD' | 'VIDEO_YOUTUBE';
  mediaUrl?: string | null;
  boutonTexte?: string | null;
  boutonLien?: string | null;
  actif: boolean;
}

const DEFAULT_HERO: HeroData = {
  titre: 'Un service, une équipe, mille possibilités',
  sousTitre: "Youth Malagasy Service, communément désignée sous le sigle YMS, est une startup malagasy spécialisée dans la révélation, la valorisation et l'accompagnement des jeunes talents. Fondée sur la conviction que chaque jeune possède un potentiel unique, YMS s'est donnée pour mission de transformer ces talents bruts en compétences professionnelles concrètes et en opportunités d'insertion réelle. Notre entreprise s'inscrit dans l'écosystème malagasy comme un acteur de changement.",
  mediaType: 'IMAGE',
  mediaUrl: null,
  boutonTexte: 'Découvrir nos services',
  boutonLien: '/services',
  actif: true,
};

export function HomeHero() {
  // On utilise directement les données statiques parfaites (sans appeler l'API)
  const hero = DEFAULT_HERO;

  // L'image de l'équipe par défaut
  const displayImage = heroImage;

  // Séparation intelligente du titre
  const words = hero.titre.split(' ');
  const splitIndex = words.length > 2 ? words.length - 2 : words.length - 1;
  const titlePart1 = words.slice(0, splitIndex).join(' ');
  const titlePart2 = words.slice(splitIndex).join(' ');

  return (
    <section className="yms-hero-split">
      <div className="yms-hero-split-glow" />

      <div className="yms-hero-split-inner">
        {/* COLONNE GAUCHE : TEXTE */}
        <div className="yms-hero-split-content">
          
          <div className="yms-hero-split-badge">
            <span className="star-icon">★</span>
            <span className="star-icon">★</span>
            <span className="star-icon">★</span>
            <span className="star-icon">★</span>
            <span className="star-icon">★</span>
            <span className="badge-text">YOUTH MALAGASY SERVICE</span>
          </div>

          <h1 className="yms-hero-split-title">
            {titlePart1} <span className="text-gold">{titlePart2}</span>
          </h1>

          {hero.sousTitre && (
            <p className="yms-hero-split-desc">
              {hero.sousTitre}
            </p>
          )}

          <div className="yms-hero-split-actions">
            {hero.boutonTexte && hero.boutonLien && (
              <a href={hero.boutonLien} className="yms-hero-split-btn">
                {hero.boutonTexte}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            )}
            
            {/* Élément de contact secondaire copié sur la maquette */}
            <div className="yms-hero-split-contact">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div className="contact-texts">
                <span className="contact-label">APPELEZ-NOUS</span>
                <span className="contact-number">038 53 283 61</span>
              </div>
            </div>
          </div>

        </div>

        {/* COLONNE DROITE : VISUEL DÉTOURÉ */}
        <div className="yms-hero-split-visual">
          <img src={displayImage} alt="YMS Hero" className="yms-hero-cutout-img" />
        </div>
      </div>
    </section>
  );
}

export default HomeHero;