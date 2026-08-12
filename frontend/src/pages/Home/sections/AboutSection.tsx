import React from 'react';
import './AboutSection.css'; // Assurez-vous que ce fichier CSS existe dans le même dossier

// --- CONFIGURATION DES DONNÉES (ÉVITE LES ERREURS D'IMPORT VITE) ---

// Images d'illustration Unsplash pour l'équipe (tailles optimisées w=300)
const teamImages = {
  member1: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?&w=300&q=80&auto=format&fit=crop&crop=faces",
  member2: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?&w=300&q=80&auto=format&fit=crop&crop=faces",
  member3: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?&w=300&q=80&auto=format&fit=crop&crop=faces",
  member4: "https://images.unsplash.com/photo-1580489944761-15a19d654956?&w=300&q=80&auto=format&fit=crop&crop=faces",
  member5: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?&w=300&q=80&auto=format&fit=crop&crop=faces",
};

// Image principale inspirante pour la philosophie (Portrait élégant w=800)
const philosophyImage = "https://images.unsplash.com/photo-1581382575275-97901c2635b7?&w=800&q=85&auto=format&fit=crop";

const teamMembers = [
  { id: 1, name: 'Tsitohaina', role: 'Direction Stratégique', image: teamImages.member1 },
  { id: 2, name: 'Nantenaina', role: 'Programmes de Formation', image: teamImages.member2 },
  { id: 3, name: 'Andry', role: 'Accompagnement Pro', image: teamImages.member3 },
  { id: 4, name: 'Miary', role: 'Partenariats Stratégiques', image: teamImages.member4 },
  { id: 5, name: 'Volana', role: 'Suivi et Évaluation', image: teamImages.member5 },
];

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

// --- COMPOSANT COMPLETT ---

export const AboutSection: React.FC = () => {
  return (
    <section className="yms-about">
      {/* SECTION 1 : L'Équipe (Bulles Circulaires) */}
      <div className="yms-about-team">
        <h2 className="yms-about-team-title">L'Équipe qui Impulse YMS</h2>
        
        <div className="yms-about-team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="yms-about-team-member">
              <div className="yms-about-team-image-container">
                <img 
                  src={member.image} 
                  alt={`Portrait de ${member.name}, ${member.role}`} 
                  className="yms-about-team-image" 
                  loading="lazy" // Optimisation du chargement
                />
                
                {/* Overlay d'information au hover */}
                <div className="yms-about-team-info-overlay">
                  <h4 className="yms-about-team-name">{member.name}</h4>
                  <p className="yms-about-team-role">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2 : La Philosophie (Bi-partite : Image + Texte) */}
      <div className="yms-about-philosophy-content">
        
        {/* Colonne Gauche : Image Inspirante */}
        <div className="yms-about-philosophy-image-wrapper">
          <img 
            src={philosophyImage} 
            alt="Portrait inspirant d'un jeune leader engagé" 
            className="yms-about-philosophy-image" 
            loading="lazy"
          />
        </div>
        
        {/* Colonne Droite : Texte Structuré */}
        <div className="yms-about-philosophy-text-wrapper">
          <h2 className="yms-about-philosophy-title">L'Essence de YMS</h2>
          
          <div className="yms-about-philosophy-pillars-grid">
            {philosophyPillars.map((pillar, index) => (
              <div key={index} className="yms-about-philosophy-pillar-item">
                <h3 className="yms-about-philosophy-pillar-title">
                  {pillar.title}
                </h3>
                <p className="yms-about-philosophy-pillar-description">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;