import { useState, useEffect, useMemo } from 'react';
import './HomeHero.css';

// URL du serveur backend API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export type HeroMediaType = 'IMAGE' | 'VIDEO_UPLOAD' | 'VIDEO_YOUTUBE';

export interface HeroData {
  id?: number;
  titre: string;
  sousTitre: string | null;
  mediaType: HeroMediaType;
  mediaUrl: string | null;
  boutonTexte: string | null;
  boutonLien: string | null;
  actif: boolean;
}

// Images par défaut
const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1280&h=720&q=80',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1280&h=720&q=80',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1280&h=720&q=80',
];

function formatMediaUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

function getYoutubeEmbedUrl(url: string | null): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11
    ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&mute=1&loop=1&playlist=${match[2]}`
    : url;
}

export function HomeHero() {
  const [hero, setHero] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/hero`);
        if (response.ok) {
          const data: HeroData = await response.json();
          setHero(data);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération du Hero:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHero();
  }, []);

  const bgImages = useMemo<string[]>(() => {
    if (!hero?.mediaUrl || hero.mediaType !== 'IMAGE') {
      return DEFAULT_IMAGES;
    }

    try {
      const parsed = JSON.parse(hero.mediaUrl);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(formatMediaUrl);
      }
    } catch {
      if (hero.mediaUrl.includes(',')) {
        return hero.mediaUrl
          .split(',')
          .map((url) => formatMediaUrl(url.trim()))
          .filter((url) => url.length > 0);
      }
    }

    return [formatMediaUrl(hero.mediaUrl)];
  }, [hero?.mediaUrl, hero?.mediaType]);

  useEffect(() => {
    if (bgImages.length <= 1 || hero?.mediaType === 'VIDEO_UPLOAD' || hero?.mediaType === 'VIDEO_YOUTUBE') {
      return;
    }

    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % bgImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [bgImages, hero?.mediaType]);

  if (loading) {
    return (
      <section className="yms-hero-glass d-flex justify-content-center align-items-center">
        <div className="spinner-border text-light me-2" role="status" />
        <span className="text-white">Chargement...</span>
      </section>
    );
  }

  if (hero && !hero.actif) {
    return null;
  }

  const youtubeEmbedUrl =
    hero?.mediaType === 'VIDEO_YOUTUBE'
      ? getYoutubeEmbedUrl(hero.mediaUrl)
      : null;

  return (
    <section className="yms-hero-glass">
      {/* 1. ARRIÈRE-PLAN DYNAMIQUE */}
      <div className="yms-hero-bg-carousel">
        {hero?.mediaType === 'VIDEO_YOUTUBE' && youtubeEmbedUrl ? (
          <iframe
            src={youtubeEmbedUrl}
            title="Vidéo d'arrière-plan Hero"
            className="hero-bg-video"
            allow="autoplay; encrypted-media"
            style={{ width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }}
          />
        ) : hero?.mediaType === 'VIDEO_UPLOAD' && hero.mediaUrl ? (
          <video
            src={formatMediaUrl(hero.mediaUrl)}
            autoPlay
            loop
            muted
            playsInline
            className="hero-bg-video"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          bgImages.map((image, index) => (
            <div
              key={index}
              className={`hero-bg-slide ${index === currentImageIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
              role="img"
              aria-label={`Slide ${index + 1}`}
            />
          ))
        )}

        <div className="yms-hero-dark-overlay" />
      </div>

      {/* 2. CONTENU DU HERO */}
      <div className="yms-hero-container">
        <div className="yms-glass-card">
          <div className="yms-hero-header">
            <h1 className="yms-hero-title">
              {hero?.titre || 'Bienvenue chez Youth Malagasy Service'}
            </h1>

            {hero?.sousTitre && (
              <h2 className="yms-hero-motto">
                <span className="gold-text">{hero.sousTitre}</span>
              </h2>
            )}
          </div>

          <p className="yms-hero-description">
            <span className="fw-bold">Youth Malagasy Service (YMS)</span> est une
            plateforme d'opportunités et de formation dédiée à la jeunesse de
            Madagascar. Inspirés par la richesse des talents locaux, nous agissons
            comme un tremplin pour développer vos compétences, vous offrir un
            accompagnement de qualité et concrétiser vos ambitions
            professionnelles et entrepreneuriales dès aujourd'hui.
          </p>

          {/* 3. BOUTONS AMÉLIORÉS */}
          <div className="yms-hero-actions">
            {hero?.boutonTexte && hero?.boutonLien ? (
              <a href={hero.boutonLien} className="btn-glass-primary">
                <span>{hero.boutonTexte}</span>
                <i className="fas fa-arrow-right btn-icon" aria-hidden="true"></i>
              </a>
            ) : (
              <a href="#opportunites" className="btn-glass-primary">
                <span>Explorer les opportunités</span>
                <i className="fas fa-arrow-right btn-icon" aria-hidden="true"></i>
              </a>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}

export default HomeHero;