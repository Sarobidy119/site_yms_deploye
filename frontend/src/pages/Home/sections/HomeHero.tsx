import { useState, useEffect } from 'react';
import './HomeHero.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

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

function buildMediaUrl(url: string | null | undefined): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  const cleanPath = url.replace(/\\/g, '/');
  const leadingSlash = cleanPath.startsWith('/') ? '' : '/';
  return `${API_BASE_URL}${leadingSlash}${cleanPath}`;
}

function getYoutubeEmbedUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/);
  return match && match[2].length === 11
    ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&mute=1&loop=1&playlist=${match[2]}&controls=0`
    : url;
}

export function HomeHero() {
  const [hero, setHero] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE_URL}/api/hero`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Erreur chargement Hero'))))
      .then((data: HeroData | HeroData[]) => {
        const item = Array.isArray(data) ? data[0] : data;
        setHero(item);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.warn('Hero dynamique indisponible:', err);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <section className="yms-hero-glass d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-light me-2" role="status" />
        <span className="text-white">Chargement...</span>
      </section>
    );
  }

  if (!hero || hero.actif === false) {
    return null;
  }

  const isYoutube = hero.mediaType === 'VIDEO_YOUTUBE';
  const isVideoUpload = hero.mediaType === 'VIDEO_UPLOAD';
  const isImage = hero.mediaType === 'IMAGE';

  const youtubeEmbedUrl = isYoutube ? getYoutubeEmbedUrl(hero.mediaUrl) : null;
  const fullMediaUrl = buildMediaUrl(hero.mediaUrl);

  return (
    <section className="yms-hero-glass">
      {/* 1. ARRIÈRE-PLAN MÉDIA */}
      <div className="yms-hero-bg-carousel">
        {isYoutube && youtubeEmbedUrl && (
          <iframe
            src={youtubeEmbedUrl}
            title="Vidéo YouTube Hero"
            className="hero-bg-video"
            allow="autoplay; encrypted-media"
            style={{ width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }}
          />
        )}

        {isVideoUpload && fullMediaUrl && (
          <video
            key={fullMediaUrl}
            src={fullMediaUrl}
            autoPlay
            loop
            muted
            playsInline
            className="hero-bg-video"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}

        {isImage && fullMediaUrl && (
          <div
            className="hero-bg-slide active"
            style={{ backgroundImage: `url("${fullMediaUrl}")` }}
            role="img"
            aria-label="Image d'arrière-plan Hero"
          />
        )}

        <div className="yms-hero-dark-overlay" />
      </div>

      {/* 2. CONTENU DU HERO (TITRE + SOUS-TITRE + UNIQUE BOUTON) */}
      <div className="yms-hero-container">
        <div className="yms-glass-card">
          
          {/* Titre */}
          <div className="yms-hero-header">
            <h1 className="yms-hero-title">{hero.titre}</h1>
          </div>

          {/* Sous-titre / Description */}
          {hero.sousTitre?.trim() && (
            <p className="yms-hero-description">
              {hero.sousTitre}
            </p>
          )}

          {/* UN UNIQUE BOUTON D'ACTION */}
          {hero.boutonTexte?.trim() && hero.boutonLien && (
            <div className="yms-hero-actions">
              <a href={hero.boutonLien} className="btn-glass-primary">
                <span>{hero.boutonTexte}</span>
                <i className="fas fa-arrow-right btn-icon" aria-hidden="true" />
              </a>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default HomeHero;