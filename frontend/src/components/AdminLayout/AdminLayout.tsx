import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAdminAuth } from "@/context/AdminAuthContext";
import logoYMS from "@/assets/logo.png";
import "./AdminLayout.css";

// Composant Helper pour les icônes SVG
function NavIcon({ name }: { name: string }) {
  switch (name) {
    case "dashboard":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
      );
    case "home":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case "about":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      );
    case "services":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "opportunities":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case "formations":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case "events":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "partners":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "media":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      );
      case "profile":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
          case "team":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    default:
      return null;
  }
}

const NAV_ITEMS = [
  { label: "Dashboard", path: "/admin/dashboard", icon: "dashboard" },
  { label: "Accueil", path: "/admin/hero", icon: "home" },
  { label: "À propos", path: "/admin/about", icon: "about" },
  { label: "Services", path: "/admin/services", icon: "services" },
  { label: "Opportunités", path: "/admin/opportunities", icon: "opportunities" },
  { label: "Formations", path: "/admin/formations", icon: "formations" },
  { label: "Événements", path: "/admin/events", icon: "events" },
  { label: "Partenariats", path: "/admin/partners", icon: "partners" },
  { label: "Médiathèque", path: "/admin/media", icon: "media" },
  { label: "Équipe", path: "/admin/team", icon: "team" },
  { label: "Profil", path: "/admin/profile", icon: "profile" },

];

export function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate("/admin/login");
  }

  function toggleSidebar() {
    setIsMobileOpen((prev) => !prev);
  }

  function closeSidebar() {
    setIsMobileOpen(false);
  }

  return (
    <div className="admin-layout">
      {/* Overlay pour fermer le sidebar en mode mobile */}
      {isMobileOpen && (
        <div className="admin-layout__overlay" onClick={closeSidebar} />
      )}

      {/* Sidebar Gauche */}
      <aside className={`admin-layout__sidebar ${isMobileOpen ? "admin-layout__sidebar--open" : ""}`}>
        <div className="admin-layout__brand">
          <img src={logoYMS} alt="YMS Logo" className="admin-layout__logo" />
          <span className="admin-layout__brand-title">YMS Admin</span>
          <button className="admin-layout__close-btn" onClick={closeSidebar}>
            &times;
          </button>
        </div>

        <nav className="admin-layout__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                isActive ? "admin-layout__link admin-layout__link--active" : "admin-layout__link"
              }
            >
              <span className="admin-layout__link-icon">
                <NavIcon name={item.icon} />
              </span>
              <span className="admin-layout__link-text">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-layout__footer">
          <button className="admin-layout__logout" onClick={handleLogout}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Colonne Droite (Top Navbar + Contenu) */}
      <div className="admin-layout__main-wrapper">
        {/* Navbar Supérieure Épurée */}
        <header className="admin-header">
          <div className="admin-header__left">
            <button className="admin-header__toggle-btn" onClick={toggleSidebar} title="Menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>

          <div className="admin-header__right">
            {/* Cloche de notification dorée */}
            <button className="admin-header__icon-btn" title="Notifications">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              <span className="admin-header__badge"></span>
            </button>

           {/* Profil Utilisateur */}
            <div className="admin-header__profile">
              <div className="admin-header__avatar">
                {admin?.nom ? admin.nom.charAt(0).toUpperCase() : "A"}
              </div>
              <span className="admin-header__username">{admin?.nom || admin?.email}</span>
            </div>
          </div>
        </header>

        {/* Contenu principal */}
        <main className="admin-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}