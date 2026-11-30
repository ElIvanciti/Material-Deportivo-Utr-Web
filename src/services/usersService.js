import { apiFetch } from "./apiClient.js";

export function getUsers() {
  return apiFetch("/api/users");
}

export function updateUserRole(userId, rol) {
  return apiFetch(`/api/users/${encodeURIComponent(userId)}/role`, {
    method: "PATCH",
    body: JSON.stringify({ rol }),
  });
}
