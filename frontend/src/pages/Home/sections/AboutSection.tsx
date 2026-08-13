import React from 'react';
import './AboutSection.css';

// Image modèle avec coins arrondis personnalisés (style sculpture/statue avec éclairage ambré)
const philosophyImage = "https://images.unsplash.com/photo-1544717305-2782549b5136?&w=800&q=85&auto=format&fit=crop";

const philosophyPillars = [
  {
    title: '1. RECONNAISSANCE DES TALENTS',
    description: 'YMS valorise et raconte le parcours des jeunes leaders malgaches, créant une visibilité authentique pour leurs projets.',
  },
  {
    title: '2. RENFORCEMENT DES COMPÉTENCES',
    description: 'Une approche pédagogique moderne pour élever le niveau technique et entrepreneurial des jeunes.',
  },
  {
    title: '3. ACCOMPAGNEMENT SUR MESURE',
    description: 'YMS s\'engage à fournir un suivi personnalisé pour chaque jeune, adaptant ses outils à chaque ambition.',
  },
  {
    title: '4. IMPACT ET RÉUSSITE',
    description: 'L\'objectif ultime est d\'atteindre des résultats durables pour l\'entrepreneuriat et l\'employabilité durable.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section className="yms-about-container">
      {/* Arrière-plan décoratif : Cercles et cercles d'ondes */}
      <div className="yms-bg-decor circles-top-left"></div>
      <div className="yms-bg-decor circles-bottom-left"></div>

      <div className="yms-about-wrapper">
        {/* Colonne Gauche : Titre, Colonnes de piliers, Bouton & Réseaux */}
        <div className="yms-about-content">
          <h2 className="yms-about-title">L'Essence de YMS</h2>

          <div className="yms-about-pillars-grid">
            {philosophyPillars.map((pillar, index) => (
              <div key={index} className="yms-about-pillar-card">
                <h3 className="yms-about-pillar-title">{pillar.title}</h3>
                <p className="yms-about-pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="yms-about-actions">
            <button className="yms-btn-outline">Écrivez-nous</button>
          </div>
        </div>

        {/* Colonne Droite : Image Encadrée avec Style Asymétrique */}
        <div className="yms-about-image-column">
          <div className="yms-image-frame">
            <img 
              src={philosophyImage} 
              alt="Sculpture / Portrait représentant l'essence YMS" 
              className="yms-about-image" 
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;