import { ReactNode } from "react";
import "./PageHero.css";

interface PageHeroProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
}

/**
 * En-tête premium partagé par les pages de contenu (Formation,
 * Événement, …). Un bandeau discret au-dessus du titre (eyebrow),
 * un titre display en grande taille, une description courte.
 */
export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <header className="page-hero">
      <div className="page-hero__inner">
        <span className="page-hero__eyebrow">{eyebrow}</span>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__description">{description}</p>
      </div>
    </header>
  );
}
