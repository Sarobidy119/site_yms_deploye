import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { ADMIN_SESSION_EXPIRED_EVENT, apiClient } from "@/config/apiClient";

interface AdminUser {
  id: number;
  email: string;
  nom?: string | null;
}

interface AdminAuthContextValue {
  admin: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

const TOKEN_KEY = "yms_admin_token";
const ADMIN_KEY = "yms_admin_user";

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restaure la session depuis le localStorage au chargement de l'app
  useEffect(() => {
    const storedAdmin = localStorage.getItem(ADMIN_KEY);
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (storedAdmin && storedToken) {
      setAdmin(JSON.parse(storedAdmin));
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleSessionExpired = () => setAdmin(null);
    window.addEventListener(ADMIN_SESSION_EXPIRED_EVENT, handleSessionExpired);
    return () => window.removeEventListener(ADMIN_SESSION_EXPIRED_EVENT, handleSessionExpired);
  }, []);

  async function login(email: string, password: string) {
    const data = await apiClient<{ token: string; admin: AdminUser }>("/admin/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(ADMIN_KEY, JSON.stringify(data.admin));
    setAdmin(data.admin);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_KEY);
    setAdmin(null);
  }

  return (
    <AdminAuthContext.Provider
      value={{ admin, isAuthenticated: !!admin, isLoading, login, logout }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth doit être utilisé à l'intérieur de AdminAuthProvider");
  }
  return context;
}
