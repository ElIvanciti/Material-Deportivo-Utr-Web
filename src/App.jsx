import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import AccessDeniedPage from "./pages/AccessDeniedPage.jsx";
import InventoryPage from "./pages/InventoryPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import MyLoansPage from "./pages/MyLoansPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import { useAuth } from "./context/useAuth.js";

function HomeRedirect() {
  const { isLoading, token } = useAuth();
  if (isLoading) return <LoadingState label="Restaurando sesión" />;
  return <Navigate replace to={token ? "/inventario" : "/login"} />;
}

function GuestRoute({ children }) {
  const { isLoading, token } = useAuth();
  if (isLoading) return <LoadingState label="Restaurando sesión" />;
  return token ? <Navigate replace to="/inventario" /> : children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <RegisterPage />
            </GuestRoute>
          }
        />
        <Route path="/acceso-restringido" element={<AccessDeniedPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/inventario" element={<InventoryPage />} />
            <Route path="/mis-prestamos" element={<MyLoansPage />} />
            <Route element={<ProtectedRoute requiredRole="ADMIN" />}>
              <Route path="/admin" element={<AdminPage />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
