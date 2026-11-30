export const TOKEN_STORAGE_KEY = "utr_auth_token";
export const USER_STORAGE_KEY = "utr_auth_user";

export function clearStoredSession() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
}
