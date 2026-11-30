import {
  useCallback,
  useMemo,
  useState,
} from "react";
import { login as loginRequest } from "../services/authService.js";
import { USER_ROLES } from "../utils/constants.js";
import {
  clearStoredSession,
  TOKEN_STORAGE_KEY,
  USER_STORAGE_KEY,
} from "../utils/session.js";
import { AuthContext } from "./authContext.js";

function restoreSession() {
  try {
    const savedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    const savedUserText = localStorage.getItem(USER_STORAGE_KEY);
    const savedUser = savedUserText ? JSON.parse(savedUserText) : null;

    if (savedToken && USER_ROLES.includes(savedUser?.rol)) {
      return { token: savedToken, user: savedUser, restoreError: "" };
    }
    clearStoredSession();
  } catch (error) {
    let message = error.message || "No se pudo restaurar la sesión.";
    try {
      clearStoredSession();
    } catch (storageError) {
      message = `${message} ${storageError.message}`;
    }
    return { token: null, user: null, restoreError: message };
  }
  return { token: null, user: null, restoreError: "" };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(restoreSession);
  const { token, user, restoreError } = session;
  const isLoading = false;

  const login = useCallback(async (credentials) => {
    const session = await loginRequest(credentials);
    if (!session?.token || !session.user || !USER_ROLES.includes(session.user.rol)) {
      throw new Error("La respuesta de autenticación no contiene token y user.rol válido.");
    }

    try {
      localStorage.setItem(TOKEN_STORAGE_KEY, session.token);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(session.user));
    } catch (error) {
      clearStoredSession();
      throw new Error(`No se pudo guardar la sesión: ${error.message}`);
    }
    setSession({
      token: session.token,
      user: session.user,
      restoreError: "",
    });
  }, []);

  const logout = useCallback(() => {
    clearStoredSession();
    setSession({ token: null, user: null, restoreError: "" });
  }, []);

  const value = useMemo(
    () => ({ token, user, isLoading, restoreError, login, logout }),
    [token, user, isLoading, restoreError, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
