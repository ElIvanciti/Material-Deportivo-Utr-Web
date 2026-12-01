import { clearStoredSession, TOKEN_STORAGE_KEY } from "../utils/session.js";

const API_URL = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");
const API_APP_TOKEN = import.meta.env.VITE_API_APP_TOKEN?.trim();

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiFetch(path, options = {}) {
  if (!API_URL) {
    throw new Error("Configura VITE_API_URL en el archivo .env.");
  }
  if (!API_APP_TOKEN) {
    throw new Error("Configura VITE_API_APP_TOKEN en el archivo .env.");
  }

  const { headers: customHeaders, ...fetchOptions } = options;
  const jwt = localStorage.getItem(TOKEN_STORAGE_KEY);
  const headers = {
    Accept: "application/json",
    ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
    ...customHeaders,
    "x-api-token": API_APP_TOKEN,
    ...(jwt ? { Authorization: `Bearer ${jwt}` } : {}),
  };
  const response = await fetch(`${API_URL}${path}`, {
    ...fetchOptions,
    headers,
  });

  if (response.status === 401) {
    clearStoredSession();
    if (window.location.pathname !== "/login") {
      window.location.replace("/login");
    }
    throw new ApiError("La sesión expiró. Inicia sesión nuevamente.", 401);
  }
  if (response.status === 403) {
    const message = "Acceso restringido. No tienes permisos para esta acción.";
    window.alert(message);
    throw new ApiError(message, 403);
  }

  const responseText = await response.text();
  let data = null;
  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new ApiError("La API devolvió una respuesta no válida.", response.status);
    }
  }
  if (!response.ok) {
    const validationMessages = Array.isArray(data?.errors)
      ? data.errors
        .map((item) => (typeof item?.mensaje === "string" ? item.mensaje.trim() : ""))
        .filter(Boolean)
      : [];
    throw new ApiError(
      validationMessages.length
        ? validationMessages.join(" ")
        : data?.message || `Error de API (${response.status}).`,
      response.status,
    );
  }
  return data;
}
