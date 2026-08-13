import { useState, useEffect } from 'react';
import './HomeHero.css';

const HERO_IMAGES = [
  // 1. Mannequin sur le podium / Défilé de mode haute couture
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1280&h=720&q=80',
  // 2. Pose mannequinat élégante dans une ambiance sombre & dorée
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1280&h=720&q=80',
  // 3. Défilé Fashion Week & vêtements structurés sur podium
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1280&h=720&q=80',
];

export function HomeHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Rotation automatique toutes les 5 secondes (identique)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="yms-hero-glass">
      {/* 1. ARRIÈRE-PLAN ANIMÉ AVEC IMAGES (Le mécanisme reste identique) */}
      <div className="yms-hero-bg-carousel">
        {HERO_IMAGES.map((image, index) => (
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
            <h1 className="yms-section-title">Présentation YMS</h1>
            
            {/* Sous-titre d'introduction */}
            <h2 className="yms-card-intro">Qui sommes-nous ?</h2>

           
          </div>

          {/* TEXTE DE DESCRIPTION / PRÉSENTATION DETAILLÉE */}
          <p className="yms-hero-description">
            <span className="fw-bold">Youth Malagasy Service (YMS)</span> est une plateforme d'opportunités et de formation dédiée à la jeunesse de Madagascar. Inspirés par la richesse des talents locaux, nous agissons comme un tremplin pour développer vos compétences, vous offrir un accompagnement de qualité et concrétiser vos ambitions professionnelles et entrepreneuriales dès aujourd'hui.
          </p>

          {/* ZONE D'ACTIONS : Boutons arrondis */}
          <div className="yms-hero-actions">
            <a href="#opportunites" className="btn-rounded-primary">
              Explorer les opportunités
            </a>
            <a href="#inscription" className="btn-rounded-secondary">
              Rejoindre la communauté
            </a>
          </div>
        </div>

        {/* Bouton 'Découvrir' flottant (Navigation vers la section suivante) */}
        <div className="yms-bottom-explore">
          <a href="#decouvrir" className="btn-explore-floating">
            <span>Découvrir YMS</span>
            <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default HomeHero;