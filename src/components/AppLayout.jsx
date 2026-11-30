import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function AppLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/inventario">
          Material Deportivo UTR
        </NavLink>
        <nav className="main-nav" aria-label="Navegación principal">
          <NavLink to="/inventario">Inventario</NavLink>
          <NavLink to="/mis-prestamos">Mis préstamos</NavLink>
          {user.rol === "ADMIN" ? <NavLink to="/admin">Administración</NavLink> : null}
        </nav>
        <div className="account">
          <span>{user.nombre || user.email} · {user.rol}</span>
          <button className="button button-quiet" onClick={handleLogout} type="button">
            Cerrar sesión
          </button>
        </div>
      </header>
      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}
