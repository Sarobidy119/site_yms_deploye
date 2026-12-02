import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  BriefcaseBusiness,
  CalendarDays,
  CalendarPlus,
  Compass,
  GraduationCap,
  Handshake,
  House,
  Info,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { MAIN_NAV_LINKS } from "@/config/navLinks";
import { useEventRegistration } from "@/context/EventRegistrationContext";
import type { NavIconName } from "@/interfaces/navigation.types";
import logo from "@/assets/logo.png";
import "./Navbar.css";

const NAV_ICONS: Record<NavIconName, typeof House> = {
  home: House,
  about: Info,
  services: BriefcaseBusiness,
  opportunity: Compass,
  formation: GraduationCap,
  event: CalendarDays,
  partners: Handshake,
  contact: Mail,
};

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openModal } = useEventRegistration();

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ferme le menu mobile avec la touche Échap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Empêche le scroll du body quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className={`yms-navbar ${isScrolled ? "yms-navbar--scrolled" : ""}`}>
      <div className="yms-navbar__inner">

        {/* Brand / Logo */}
        <NavLink to="/" className="yms-navbar__brand" onClick={closeMenu}>
          {logo && <img src={logo} alt="Youth Malagasy Service" className="yms-navbar__logo" />}
          <div className="yms-navbar__brand-text">
            <span>YMS</span>
            <small>Youth Malagasy Service</small>
          </div>
        </NavLink>

        {/* Navigation Centrée */}
        <nav
          id="primary-navigation"
          className={`yms-navbar__links ${isMenuOpen ? "yms-navbar__links--open" : ""}`}
        >
          <ul>
            {MAIN_NAV_LINKS.map((item) => {
              const Icon = NAV_ICONS[item.icon];

              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive ? "yms-navbar__link yms-navbar__link--active" : "yms-navbar__link"
                    }
                  >
                    <Icon size={18} strokeWidth={1.8} className="yms-navbar__link-icon" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Overlay pour fermer le menu mobile en cliquant en dehors */}
        {isMenuOpen && (
          <div className="yms-navbar__overlay" onClick={closeMenu} aria-hidden="true" />
        )}

        {/* Action Button & Toggle Mobile */}
        <div className="yms-navbar__actions">
          <button
            type="button"
            className="yms-navbar__cta"
            onClick={() => {
              closeMenu();
              openModal();
            }}
            aria-label="Inscription à l'Événement"
            title="Inscription à l'Événement"
          >
            <CalendarPlus size={17} strokeWidth={2} className="yms-navbar__cta-icon" aria-hidden="true" />
            <span className="yms-navbar__cta-label--desktop">Inscription à l&apos;Événement</span>
            <span className="yms-navbar__cta-label--mobile">INSCRIPTION</span>
          </button>

          <button
            type="button"
            className={`yms-navbar__toggle ${isMenuOpen ? "yms-navbar__toggle--active" : ""}`}
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={25} strokeWidth={2} /> : <Menu size={25} strokeWidth={2} />}
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
