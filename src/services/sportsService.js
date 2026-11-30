import { apiFetch } from "./apiClient.js";

export function getItems({ deporte = "", disponible = false } = {}) {
  const query = new URLSearchParams();
  if (deporte) query.set("deporte", deporte);
  if (disponible) query.set("disponible", "true");
  const suffix = query.size ? `?${query.toString()}` : "";
  return apiFetch(`/api/sports/items${suffix}`);
}

export function createLoan(loan) {
  return apiFetch("/api/sports/loans", {
    method: "POST",
    body: JSON.stringify(loan),
  });
}

export function getLoans() {
  return apiFetch("/api/sports/loans");
}

export function createItem(item) {
  return apiFetch("/api/sports/items", {
    method: "POST",
    body: JSON.stringify(item),
  });
}

export function updateItem(itemId, item) {
  return apiFetch(`/api/sports/items/${encodeURIComponent(itemId)}`, {
    method: "PATCH",
    body: JSON.stringify(item),
  });
}

export function returnLoan(loanId, details) {
  return apiFetch(
    `/api/sports/loans/${encodeURIComponent(loanId)}/return`,
    {
      method: "PATCH",
      body: JSON.stringify(details),
    },
  );
}
