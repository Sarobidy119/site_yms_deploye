import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { MAIN_NAV_LINKS } from "@/config/navLinks";
import logo from "@/assets/logo.png";
import "./Navbar.css";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
            {MAIN_NAV_LINKS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive ? "yms-navbar__link yms-navbar__link--active" : "yms-navbar__link"
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Button & Toggle Mobile */}
        <div className="yms-navbar__actions">
          <NavLink to="/contact" className="yms-navbar__cta">
            Rejoignez-nous
          </NavLink>

          <button
            type="button"
            className={`yms-navbar__toggle ${isMenuOpen ? "yms-navbar__toggle--active" : ""}`}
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



export default Navbar; 