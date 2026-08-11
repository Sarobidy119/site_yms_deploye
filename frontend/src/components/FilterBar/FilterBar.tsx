import "./FilterBar.css";

export interface FilterSelectConfig {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  selects?: FilterSelectConfig[];
  resultCount: number;
  resultLabel: string;
}

/**
 * Barre de filtres réutilisable : un champ de recherche texte et,
 * au besoin, une série de listes déroulantes (catégorie, niveau…).
 * Purement contrôlée : la page appelante détient l'état et la
 * logique de filtrage, ce composant ne fait qu'afficher les
 * contrôles (Single Responsibility Principle).
 */
export function FilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  selects = [],
  resultCount,
  resultLabel,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__controls">
        <label className="filter-bar__search">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
        </label>

        {selects.map((select) => (
          <label className="filter-bar__select" key={select.id}>
            <span className="filter-bar__select-label">{select.label}</span>
            <select
              value={select.value}
              onChange={(event) => select.onChange(event.target.value)}
            >
              {select.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <p className="filter-bar__count" role="status">
        {resultCount} {resultLabel}
      </p>
    </div>
  );
}
