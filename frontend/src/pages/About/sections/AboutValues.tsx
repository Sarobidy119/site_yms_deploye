import React from 'react';
import './AboutValues.css';

interface Props {
  valeurs?: string | null;
}

export const AboutValues: React.FC<Props> = ({ valeurs }) => {
  // Liste des valeurs fondamentales
  const defaultValues = [
    {
      title: "Excellence",
      desc: "Viser la qualité et la rigueur dans chacune de nos initiatives pour un impact durable."
    },
    {
      title: "Innovation",
      desc: "Développer des opportunités adaptées et modernes pour répondre aux défis des jeunes."
    },
    {
      title: "Engagement",
      desc: "Dédier notre énergie à l'épanouissement et à la réussite de la jeunesse malagasy."
    },
    {
      title: "Solidarité",
      desc: "Favoriser l'entraide, le réseau et l'inclusion au sein de notre communauté."
    }
  ];

  return (
    <section className="yms-values-section">
      <div className="yms-values-container">
        
        {/* Subtil rappel discret au lieu d'un grand titre */}
        <div className="yms-values-top-bar">
          <span className="yms-badge-gold">NOS PILIERS FONDAMENTAUX</span>
        </div>

        {/* SI VALEURS DYNAMIQUES DU BACKEND (TEXTE BRUT) */}
        {valeurs ? (
          <div className="yms-values-custom-card">
            <p className="yms-values-custom-text">{valeurs}</p>
          </div>
        ) : (
          /* GRILLE DE VALEURS SOUS FORME DE CARTES ÉLÉGANTES */
          <div className="yms-values-grid">
            {defaultValues.map((val, index) => (
              <div className="yms-value-card" key={index}>
                <div className="yms-value-header">
                  <span className="yms-value-number">0{index + 1}</span>
                  <h3 className="yms-value-title">{val.title}</h3>
                </div>
                <p className="yms-value-desc">{val.desc}</p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default AboutValues;