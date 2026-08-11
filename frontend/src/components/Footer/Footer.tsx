import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { FOOTER_LINK_GROUPS, SOCIAL_LINKS } from "@/config/navLinks";
import { CONTACT_INFO, MAP_COORDINATES } from "@/config/contactInfo";
import { SocialIcon } from "@/components/icons/SocialIcon";
import { ContactIcon } from "@/components/icons/ContactIcon";
import logo from "@/assets/logo.png";
import "./Footer.css";

/**
 * Pied de page.
 * Colonnes (marque, liens rapides, activités, contact + mini-carte,
 * newsletter) puis ligne de copyright compacte.
 *
 * Animation : le footer est masqué par défaut (opacity 0 + léger
 * décalage vers le bas) et se révèle en cascade, colonne par colonne,
 * dès qu'il entre dans le viewport (IntersectionObserver) — même
 * logique de "grande animation" que le navbar, mais déclenchée au
 * scroll plutôt qu'au montage puisqu'il est en bas de page.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = footerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const mapBbox = `${MAP_COORDINATES.lng - 0.035}%2C${MAP_COORDINATES.lat - 0.03}%2C${
    MAP_COORDINATES.lng + 0.035
  }%2C${MAP_COORDINATES.lat + 0.03}`;
  const mapMarker = `${MAP_COORDINATES.lat}%2C${MAP_COORDINATES.lng}`;
  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${mapBbox}&layer=mapnik&marker=${mapMarker}`;
  const mapFullUrl = `https://www.openstreetmap.org/?mlat=${MAP_COORDINATES.lat}&mlon=${MAP_COORDINATES.lng}#map=14/${MAP_COORDINATES.lat}/${MAP_COORDINATES.lng}`;

  return (
    <footer
      ref={footerRef}
      className={`footer ${isVisible ? "footer--visible" : ""}`}
    >
      {/* Colonnes principales */}
      <div className="footer__main">
        <div className="footer__main-inner">
          <div className="footer__brand">
            <img src={logo} alt="Youth Malagasy Service" className="footer__logo" />
            <p>
              Youth Malagasy Service accompagne la jeunesse malgache à travers
              des activités, des formations et des événements fédérateurs.
            </p>
            <ul className="footer__socials">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.label}>
                    <SocialIcon icon={social.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {FOOTER_LINK_GROUPS.map((group) => (
            <div className="footer__group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link.path}>
                    <NavLink to={link.path}>{link.label}</NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer__group footer__contact">
            <h3>Contact</h3>
            <ul className="footer__contact-list">
              {CONTACT_INFO.map((entry) => (
                <li key={entry.label}>
                  <ContactIcon icon={entry.icon} />
                  {entry.href ? <a href={entry.href}>{entry.label}</a> : <span>{entry.label}</span>}
                </li>
              ))}
            </ul>

            <a
              className="footer__map"
              href={mapFullUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Voir Youth Malagasy Service sur la carte (ouvre dans un nouvel onglet)"
            >
              <iframe
                className="footer__map-frame"
                src={mapEmbedUrl}
                title="Localisation Youth Malagasy Service"
                loading="lazy"
                tabIndex={-1}
                aria-hidden="true"
              />
              <span className="footer__map-label">Voir sur la carte</span>
            </a>
          </div>

          <div className="footer__group footer__newsletter">
            <h3>Newsletter</h3>
            <p>Reçois nos actualités et nos prochains événements.</p>
            <form
              className="footer__newsletter-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <input type="email" placeholder="Ton adresse e-mail" required />
              <button type="submit" aria-label="S'abonner">
                →
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bas de page */}
      <div className="footer__bottom">
        <p>© {currentYear} Youth Malagasy Service. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
