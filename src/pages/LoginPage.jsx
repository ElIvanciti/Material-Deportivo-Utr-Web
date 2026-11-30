import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, restoreError } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.email.trim() || !form.password) {
      setError("Ingresa tu correo electrónico y contraseña.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      await login({ email: form.email.trim(), password: form.password });
      const destination = location.state?.from?.pathname || "/inventario";
      navigate(destination, { replace: true });
    } catch (requestError) {
      setError(requestError.message || "No se pudo iniciar sesión.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Universidad Tecnológica de la Región</p>
        <h1>Iniciar sesión</h1>
        <p className="muted">Ingresa para consultar y solicitar material deportivo.</p>
        {restoreError ? <p className="notice notice-error" role="alert">{restoreError}</p> : null}
        <form className="form-stack" onSubmit={handleSubmit}>
          <label>
            Correo electrónico
            <input
              autoComplete="email"
              name="email"
              onChange={handleChange}
              required
              type="email"
              value={form.email}
            />
          </label>
          <label>
            Contraseña
            <input
              autoComplete="current-password"
              name="password"
              onChange={handleChange}
              required
              type="password"
              value={form.password}
            />
          </label>
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <button className="button button-primary button-full" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Validando…" : "Entrar"}
          </button>
        </form>
        <p className="auth-switch">
          ¿Aún no tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </section>
    </main>
  );
}
