import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { MAIN_NAV_LINKS, SOCIAL_LINKS } from "@/config/navLinks";
import { CONTACT_INFO } from "@/config/contactInfo";
import { SocialIcon } from "@/components/icons/SocialIcon";
import { NavIcon } from "@/components/icons/NavIcon";
import logo from "@/assets/logo.png";
import "./Navbar.css";

/**
 * Barre de navigation.
 * Structure identique à la maquette de référence (top bar d'infos,
 * puis barre principale logo / liens / bouton d'action), seul le
 * contenu change : les liens pointent vers les pages du projet YMS
 * et les icônes reprennent la couleur or de la charte.
 *
 * Animations :
 * - À l'ouverture : le navbar glisse depuis le haut et chaque lien
 *   apparaît en cascade (voir Navbar.css, "entrance animation").
 * - Au scroll : la barre d'infos se replie et la barre principale se
 *   compacte / s'assombrit avec un fond flouté (classe .navbar--scrolled).
 */
export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      {/* Barre du haut : infos de contact + réseaux sociaux */}
      <div className="navbar__topbar">
        <div className="navbar__topbar-inner">
          <ul className="navbar__contact-info">
            {CONTACT_INFO.slice(0, 3).map((entry) => (
              <li key={entry.label}>
                {entry.href ? <a href={entry.href}>{entry.label}</a> : entry.label}
              </li>
            ))}
            <li>Lun - Sam : 08h00 - 18h00</li>
          </ul>
          <ul className="navbar__socials">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.label}>
                  <SocialIcon icon={social.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Barre principale : logo, liens, bouton d'action */}
      <div className="navbar__main">
        <NavLink to="/" className="navbar__brand" onClick={closeMenu}>
          <img src={logo} alt="Youth Malagasy Service" className="navbar__logo" />
          <span className="navbar__brand-text">
            Youth Malagasy
            <small>Service</small>
          </span>
        </NavLink>

        <nav
          id="primary-navigation"
          className={`navbar__links ${isMenuOpen ? "navbar__links--open" : ""}`}
        >
          <ul>
            {MAIN_NAV_LINKS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive ? "navbar__link navbar__link--active" : "navbar__link"
                  }
                >
                  <NavIcon icon={item.icon} />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <NavLink to="/contact" className="navbar__cta">
            Rejoignez-nous
          </NavLink>

          <button
            type="button"
            className="navbar__toggle"
            aria-label="Ouvrir le menu"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
