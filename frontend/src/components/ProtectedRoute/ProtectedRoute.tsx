import { Navigate } from "react-router-dom";
import { useAdminAuth } from "@/context/AdminAuthContext";
import type { ReactNode } from "react";

/**
 * Bloque l'accès aux pages Admin si l'utilisateur n'est pas connecté.
 * Redirige vers la page de connexion sinon.
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return <div className="admin-loading">Chargement...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}