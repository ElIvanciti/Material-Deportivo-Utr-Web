import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">404</p>
        <h1>Página no encontrada</h1>
        <p className="muted">La ruta solicitada no existe.</p>
        <Link className="button button-primary button-link" to="/">Ir al inicio</Link>
      </section>
    </main>
  );
}
