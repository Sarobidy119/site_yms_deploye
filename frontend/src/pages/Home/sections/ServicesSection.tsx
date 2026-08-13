import React, { useEffect, useState } from 'react';
import './ServicesSection.css';

// URL du serveur backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

// Type correspondant au modèle Prisma du backend
export interface ServiceData {
  id: number;
  titre: string;
  type?: string;
  description: string;
  description1?: string | null;
  description2?: string | null;
  description3?: string | null;
  image?: string | null;
  icone?: string | null;
  ordre?: number;
  statut?: string;
}

// Icônes SVG par défaut
const GraduationCapIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);

const AwardIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/>
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

// Données par défaut affichées immédiatement (si l'API échoue ou exige une authentification admin)
const DEFAULT_SERVICES: ServiceData[] = [
  {
    id: 1,
    titre: "Formations & Ateliers",
    description: "Des programmes intensifs axés sur la pratique pour développer des compétences techniques et entrepreneuriales clés.",
    icone: "graduation-cap",
  },
  {
    id: 2,
    titre: "Accompagnement Pro",
    description: "Un suivi personnalisé et du coaching stratégique pour concrétiser vos projets d'entreprise ou réussir votre insertion.",
    icone: "briefcase",
  },
  {
    id: 3,
    titre: "Réseau & Partenariats",
    description: "Mise en relation avec des mentors, des partenaires stratégiques et des opportunités d'orientation professionnelles.",
    icone: "award",
  },
];

function formatMediaUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export const ServicesSection: React.FC = () => {
  const [services, setServices] = useState<ServiceData[]>(DEFAULT_SERVICES);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        // 1. Récupération dynamique du token s'il est stocké localement
        const token = localStorage.getItem('token') || sessionStorage.getItem('token');

        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };

        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        // 2. Appel vers votre route d'API existante
        const response = await fetch(`${API_BASE_URL}/api/admin/services`, {
          method: 'GET',
          headers,
        });

        if (response.ok) {
          const data: ServiceData[] = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            setServices(data);
          }
        } else {
          console.warn(`L'API a répondu avec le statut ${response.status}. Utilisation des données par défaut.`);
        }
      } catch (error) {
        console.error("Impossible de contacter le backend pour les services :", error);
      }
    };

    fetchServices();
  }, []);

  // Affichage de l'icône ou de l'image issue du backend Prisma
  const renderServiceIcon = (service: ServiceData, index: number) => {
    if (service.image) {
      return (
        <img 
          src={formatMediaUrl(service.image)} 
          alt={service.titre} 
          style={{ width: '40px', height: '40px', objectFit: 'contain' }}
        />
      );
    }

    if (service.icone && service.icone.includes('fa-')) {
      return <i className={service.icone} aria-hidden="true"></i>;
    }

    if (service.icone === 'graduation-cap' || index % 3 === 0) {
      return <GraduationCapIcon />;
    }
    if (service.icone === 'briefcase' || index % 3 === 1) {
      return <BriefcaseIcon />;
    }
    return <AwardIcon />;
  };

  return (
    <section className="yms-services">
      <div className="yms-services-container">

         {/* En-tête de section */}
        <div className="yms-partners-header">
          <span className="yms-partners-badge">NOS EXPERTISES</span>
          <h2 className="yms-partners-title">SERVICES</h2>
          <div className="yms-partners-gold-line"></div>
        </div>

        
       

        {/* Grille des Services */}
        <div className="yms-services-grid">
          {services.map((service, index) => (
            <div key={service.id || index} className="yms-service-card">
              <div className="yms-service-icon-wrapper">
                {renderServiceIcon(service, index)}
              </div>
              <h3 className="yms-service-card-title">{service.titre}</h3>
              <p className="yms-service-card-description">{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;