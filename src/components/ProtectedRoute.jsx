import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import LoadingState from "./LoadingState.jsx";

export default function ProtectedRoute({ requiredRole }) {
  const { isLoading, token, user } = useAuth();
  const location = useLocation();

  if (isLoading) return <LoadingState label="Restaurando sesión" />;
  if (!token || !user) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }
  if (requiredRole && user.rol !== requiredRole) {
    return <Navigate replace to="/acceso-restringido" />;
  }
  return <Outlet />;
}
