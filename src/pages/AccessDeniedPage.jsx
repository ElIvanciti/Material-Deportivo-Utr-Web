import { Link } from "react-router-dom";

export default function AccessDeniedPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">403 · Acceso restringido</p>
        <h1>Permiso insuficiente</h1>
        <p className="muted">Tu cuenta no tiene el rol requerido para consultar esta sección.</p>
        <Link className="button button-primary button-link" to="/inventario">Volver al inventario</Link>
      </section>
    </main>
  );
}
