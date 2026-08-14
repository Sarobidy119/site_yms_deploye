import { useState, useEffect } from 'react';
import './HomeHero.css';

const HERO_IMAGES = [
  // Défilé de mode avec podium et projecteurs dorés
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1280&h=720&q=80',

  // Pose mannequinat haute couture dans une ambiance sombre
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1280&h=720&q=80',

  // Portrait éditorial mannequinat avec tons dorés chaleureux
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1280&h=720&q=80',
];

const ORGANISATION_NAME = 'Youth Malagasy Service (YMS)';

interface HeroContent {
  titre?: string;
  introTitre?: string | null;
  sectionTitre?: string | null;
  description?: string | null;
  images?: unknown;
  boutonTexte?: string | null;
  boutonLien?: string | null;
  boutonSecondaireTexte?: string | null;
  boutonSecondaireLien?: string | null;
  decouvrirTexte?: string | null;
  decouvrirLien?: string | null;
}

const DEFAULT_HERO = {
  titre: 'Qui sommes-nous ?', introTitre: 'Qui sommes-nous ?', sectionTitre: 'Présentation YMS',
  description: `${ORGANISATION_NAME} est une plateforme d'opportunités et de formation dédiée à la jeunesse de Madagascar. Inspirés par la richesse des talents locaux, nous agissons comme un tremplin pour développer vos compétences, vous offrir un accompagnement de qualité et concrétiser vos ambitions professionnelles et entrepreneuriales dès aujourd'hui.`,
  images: HERO_IMAGES, boutonTexte: 'Explorer les opportunités', boutonLien: '#opportunites',
  boutonSecondaireTexte: 'Rejoindre la communauté', boutonSecondaireLien: '#inscription',
  decouvrirTexte: 'Découvrir YMS', decouvrirLien: '#decouvrir',
};

function normaliseHero(data: HeroContent): typeof DEFAULT_HERO {
  const images = Array.isArray(data.images) && data.images.every((image) => typeof image === 'string')
    ? data.images : HERO_IMAGES;
  return {
    titre: data.introTitre || DEFAULT_HERO.titre,
    introTitre: data.introTitre || DEFAULT_HERO.introTitre,
    sectionTitre: data.sectionTitre || DEFAULT_HERO.sectionTitre,
    description: data.description || DEFAULT_HERO.description,
    images: images.length ? images : HERO_IMAGES,
    boutonTexte: data.boutonTexte || DEFAULT_HERO.boutonTexte,
    boutonLien: data.boutonLien || DEFAULT_HERO.boutonLien,
    boutonSecondaireTexte: data.boutonSecondaireTexte || DEFAULT_HERO.boutonSecondaireTexte,
    boutonSecondaireLien: data.boutonSecondaireLien || DEFAULT_HERO.boutonSecondaireLien,
    decouvrirTexte: data.decouvrirTexte || DEFAULT_HERO.decouvrirTexte,
    decouvrirLien: data.decouvrirLien || DEFAULT_HERO.decouvrirLien,
  };
}

export function HomeHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [hero, setHero] = useState<typeof DEFAULT_HERO>(DEFAULT_HERO);

  useEffect(() => {
    const controller = new AbortController();
    const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';
    fetch(`${apiUrl}/api/hero`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Hero indisponible')))
      .then((data: HeroContent) => setHero(normaliseHero(data)))
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === 'AbortError')) console.warn('Hero dynamique indisponible.', error);
      });
    return () => controller.abort();
  }, []);

  // Rotation automatique toutes les 5 secondes (identique)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % hero.images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [hero.images.length]);

  return (
    <section className="yms-hero-glass">
      {/* 1. ARRIÈRE-PLAN ANIMÉ AVEC IMAGES (Le mécanisme reste identique) */}
      <div className="yms-hero-bg-carousel">
        {hero.images.map((image, index) => (
          <div
            key={index}
            className={`hero-bg-slide ${index === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image})` }}
            role="img" 
            aria-label={`Slide d'arrière-plan ${index + 1}`}
          />
        ))}
        {/* Voile sombre pour garantir la lisibilité du texte */}
        <div className="yms-hero-dark-overlay" />
      </div>

      {/* 2. CONTENU DU HERO - Zone de texte et actions */}
      <div className="yms-hero-container">
        
        {/* Carte principale en Glassmorphism */}
        <div className="yms-glass-card">
          
          

          {/* ZONE DE TITRE : Présentation et Slogan */}
          <div className="yms-hero-header">
            {/* Titre de section pour la présentation (accessibilité) */}
            <h1 className="yms-section-title">{hero.sectionTitre}</h1>
            
            {/* Sous-titre d'introduction */}
            <h2 className="yms-card-intro">{hero.titre}</h2>

           
          </div>

          {/* TEXTE DE DESCRIPTION / PRÉSENTATION DETAILLÉE */}
          <p className="yms-hero-description">
            {hero.description.startsWith(ORGANISATION_NAME) ? (
              <><span className="fw-bold">{ORGANISATION_NAME}</span>{hero.description.slice(ORGANISATION_NAME.length)}</>
            ) : hero.description}
          </p>

          {/* ZONE D'ACTIONS : Boutons arrondis */}
          <div className="yms-hero-actions">
            <a href={hero.boutonLien} className="btn-rounded-primary">
              {hero.boutonTexte}
            </a>
            <a href={hero.boutonSecondaireLien} className="btn-rounded-secondary">
              {hero.boutonSecondaireTexte}
            </a>
          </div>
        </div>

        {/* Bouton 'Découvrir' flottant (Navigation vers la section suivante) */}
        <div className="yms-bottom-explore">
          <a href={hero.decouvrirLien} className="btn-explore-floating">
            <span>{hero.decouvrirTexte}</span>
            <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default HomeHero;
