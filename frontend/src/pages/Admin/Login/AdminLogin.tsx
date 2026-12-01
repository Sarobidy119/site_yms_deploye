import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "@/context/AdminAuthContext";
import logoYMS from "@/assets/logo.png";
import "./AdminLogin.css";

export function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAdminAuth();
  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await login(email, password);
      navigate("/admin/registrations");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de connexion.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="admin-login">
      {/* Halo lumineux d'ambiance responsive */}
      <div className="admin-login__bg-glow" />

      <div className="admin-login__container">
        <form className="admin-login__form" onSubmit={handleSubmit}>
          {/* Logo YMS en haut */}
          <div className="admin-login__brand">
            <img src={logoYMS} alt="YMS Model Agency Logo" className="admin-login__logo" />
          </div>

          <h1 className="admin-login__title">Connexion Admin</h1>
          <p className="admin-login__subtitle">Youth Malagasy Service — Model Agency</p>

          {error && <div className="admin-login__error" role="alert">{error}</div>}

          <div className="admin-login__group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="admin@yms-agency.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
            />
          </div>

          <div className="admin-login__group">
            <label htmlFor="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="admin-login__btn" disabled={isLoading}>
            {isLoading ? "Connexion en cours..." : "Accéder au studio"}
          </button>
        </form>
      </div>
    </div>
  );
}