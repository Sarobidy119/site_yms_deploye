import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { fetchAdminDashboard } from "@/services/adminDashboardService";
import logoYMS from "@/assets/logo.png";
import "./AdminLayout.css";

interface NavItem {
  label: string;
  path: string;
  badgeKey?: "contacts" | "registrations";
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Tableau de bord",
    path: "/admin/dashboard",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    ),
  },
  {
    label: "Inscriptions",
    path: "/admin/registrations",
    badgeKey: "registrations",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Messages Contact",
    path: "/admin/contacts",
    badgeKey: "contacts",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [counts, setCounts] = useState({ unreadContacts: 0, pendingRegistrations: 0 });

  const refreshCounts = useCallback(async () => {
    try {
      const dashboard = await fetchAdminDashboard();
      setCounts({
        unreadContacts: dashboard.contacts.unread,
        pendingRegistrations: dashboard.registrations.pending,
      });
    } catch {
      // Ne bloque pas l'interface admin en cas d'indisponibilité réseau ponctuelle.
    }
  }, []);

  useEffect(() => {
    void refreshCounts();
  }, [location.pathname, refreshCounts]);

  useEffect(() => {
    const handleRefresh = () => {
      void refreshCounts();
    };
    const handleFocus = () => {
      void refreshCounts();
    };

    window.addEventListener("yms:admin-counts-refresh", handleRefresh);
    window.addEventListener("focus", handleFocus);
    const intervalId = window.setInterval(handleRefresh, 30000);

    return () => {
      window.removeEventListener("yms:admin-counts-refresh", handleRefresh);
      window.removeEventListener("focus", handleFocus);
      window.clearInterval(intervalId);
    };
  }, [refreshCounts]);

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
      {isMobileOpen && (
        <div className="admin-layout__overlay" onClick={closeSidebar} />
      )}

      <aside className={`admin-layout__sidebar ${isMobileOpen ? "admin-layout__sidebar--open" : ""}`}>
        <div className="admin-layout__brand">
          <img src={logoYMS} alt="YMS Logo" className="admin-layout__logo" />
          <span className="admin-layout__brand-title">YMS Admin</span>
          <button type="button" className="admin-layout__close-btn" onClick={closeSidebar}>
            &times;
          </button>
        </div>

        <nav className="admin-layout__nav">
          {NAV_ITEMS.map((item) => {
            const badgeCount =
              item.badgeKey === "contacts"
                ? counts.unreadContacts
                : item.badgeKey === "registrations"
                  ? counts.pendingRegistrations
                  : 0;
            const badgeLabel = badgeCount > 99 ? "99+" : String(badgeCount);
            const badgeTooltip =
              item.badgeKey === "contacts"
                ? `${badgeCount} message${badgeCount > 1 ? "s" : ""} non lu${badgeCount > 1 ? "s" : ""}`
                : `${badgeCount} inscription${badgeCount > 1 ? "s" : ""} en attente`;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  isActive ? "admin-layout__link admin-layout__link--active" : "admin-layout__link"
                }
              >
                <span className="admin-layout__link-icon">{item.icon}</span>
                <span className="admin-layout__link-text">{item.label}</span>
                {badgeCount > 0 && (
                  <span
                    className={`admin-layout__badge ${
                      item.badgeKey === "contacts"
                        ? "admin-layout__badge--alert"
                        : "admin-layout__badge--pending"
                    }`}
                    title={badgeTooltip}
                    aria-label={badgeTooltip}
                  >
                    {badgeLabel}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-layout__footer">
          <Link to="/" className="admin-layout__site-link">
            Retour au site
          </Link>
          <button type="button" className="admin-layout__logout" onClick={handleLogout}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      <div className="admin-layout__main-wrapper">
        <header className="admin-header">
          <div className="admin-header__left">
            <button type="button" className="admin-header__toggle-btn" onClick={toggleSidebar} title="Menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>

          <div className="admin-header__right">
            <div className="admin-header__profile">
              <div className="admin-header__avatar">
                {admin?.nom ? admin.nom.charAt(0).toUpperCase() : "A"}
              </div>
              <span className="admin-header__username">{admin?.nom || admin?.email}</span>
            </div>
          </div>
        </header>

        <main className="admin-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
