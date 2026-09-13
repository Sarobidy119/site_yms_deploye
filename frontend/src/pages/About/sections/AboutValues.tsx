import React, { useMemo } from 'react';
import './AboutValues.css';

interface ValueItem {
  icon: string;
  title: string;
  desc: string;
}

interface Props {
  valeurs?: string | null;
}

// ── Icônes SVG inline par nom de valeur ──────────────────────────
const ICON_MAP: Record<string, string> = {
  professionnalisme: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
  respect: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  discipline: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  créativité: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  innovation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/></svg>`,
  'esprit d\'équipe': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  responsabilité: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  excellence: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  'développement humain': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22V12"/><path d="M12 12C12 12 7 9.5 7 6a5 5 0 0 1 10 0c0 3.5-5 6-5 6z"/><path d="M5 22c0-3.87 3.13-7 7-7s7 3.13 7 7"/></svg>`,
  default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
};

function getIcon(title: string): string {
  const key = title.toLowerCase().trim();
  return ICON_MAP[key] ?? ICON_MAP['default'];
}

// ── Parser le texte brut du backend ─────────────────────────────
// Format attendu : "Titre\nDescription\nTitre2\nDescription2..."
function parseValuesText(text: string): ValueItem[] {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const items: ValueItem[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const next = lines[i + 1];

    // Heuristique : si la ligne est courte (≤ 40 chars) et la suivante est longue → c'est un titre
    if (line.length <= 45 && next && next.length > 40) {
      items.push({ icon: getIcon(line), title: line, desc: next });
      i++; // sauter la description
    }
    // Si la ligne commence par une majuscule et est courte → titre seul
    else if (line.length <= 45 && /^[A-ZÀ-Ö]/.test(line)) {
      items.push({ icon: getIcon(line), title: line, desc: '' });
    }
  }

  return items.length > 0 ? items : [{ icon: getIcon('default'), title: 'Nos valeurs', desc: text }];
}

// ── Valeurs statiques par défaut ─────────────────────────────────
const DEFAULT_VALUES: ValueItem[] = [
  { icon: getIcon('professionnalisme'), title: 'Professionnalisme', desc: "Nous exigeons l'excellence dans chaque détail, de la première impression au suivi final." },
  { icon: getIcon('respect'),           title: 'Respect',           desc: "Nous traitons chaque personne avec dignité, quelle que soit son expérience ou son statut." },
  { icon: getIcon('discipline'),        title: 'Discipline',        desc: "Nous croyons que la créativité sans rigueur ne vaut rien. La discipline est le moteur de l'excellence." },
  { icon: getIcon('créativité'),        title: 'Créativité',        desc: "Nous encourageons l'expression personnelle et l'innovation dans chaque projet." },
  { icon: getIcon('innovation'),        title: 'Innovation',        desc: "Nous remettons en question les méthodes dépassées pour inventer de meilleures solutions." },
  { icon: getIcon("esprit d'équipe"),   title: "Esprit d'équipe",   desc: "Nous réussissons ensemble. La collaboration prime sur l'individualisme." },
  { icon: getIcon('responsabilité'),    title: 'Responsabilité',    desc: "Chacun assume ses engagements et ses impacts sur l'ensemble de l'organisation." },
  { icon: getIcon('excellence'),        title: 'Excellence',        desc: "Nous ne visons pas la moyenne. Nous visons l'exceptionnel, même dans les tâches modestes." },
];

// ─────────────────────────────────────────────────────────────────
export const AboutValues: React.FC<Props> = ({ valeurs }) => {
  const items = useMemo<ValueItem[]>(() => {
    if (!valeurs) return DEFAULT_VALUES;
    const parsed = parseValuesText(valeurs);
    return parsed.length > 0 ? parsed : DEFAULT_VALUES;
  }, [valeurs]);

  return (
    <section className="yms-values-section">
      <div className="yms-values-container">

        {/* En-tête */}
        <div className="yms-values-header">
          <span className="yms-badge-gold">NOS PILIERS FONDAMENTAUX</span>
          <h2 className="yms-values-title">
            Ce qui nous <span className="text-gold">définit</span>
          </h2>
          <p className="yms-values-subtitle">
            Les valeurs de YMS ne sont pas de simples mots affichés sur un mur. Elles sont le ciment de notre culture, le filtre de nos décisions.
          </p>
        </div>

        {/* Grille 4 colonnes */}
        <div className="yms-values-grid">
          {items.map((val, index) => (
            <div className="yms-value-card" key={index}>
              {/* Icône */}
              <div
                className="yms-value-icon"
                dangerouslySetInnerHTML={{ __html: val.icon }}
              />
              {/* Numéro */}
              <span className="yms-value-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              {/* Titre */}
              <h3 className="yms-value-title">{val.title}</h3>
              {/* Description */}
              {val.desc && <p className="yms-value-desc">{val.desc}</p>}
              {/* Déco */}
              <div className="yms-value-glow" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutValues;