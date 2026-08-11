import { useEffect, useRef, useState } from "react";

/**
 * Retourne une ref à poser sur un élément + un booléen `isVisible` qui
 * passe à true dès que l'élément entre dans le viewport (une seule
 * fois). Utilisé pour déclencher les animations d'apparition (fade +
 * translate) au scroll sur la page Services.
 */
export function useRevealOnScroll<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Si l'utilisateur préfère moins d'animations, on affiche direct
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}