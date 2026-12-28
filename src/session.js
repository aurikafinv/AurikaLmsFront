// Everything one person's login leaves in this browser.
const KEYS = ["authToken", "privilege", "username", "userId", "user_id", "user_name"];

export const isLoggedIn = () => !!localStorage.getItem("authToken");

export function saveSession(data) {
  localStorage.setItem("authToken", data.token);
  localStorage.setItem("privilege", data.privilege || "{}");
  localStorage.setItem("username", data.user_name);
  localStorage.setItem("userId", data.user_id);
}

export function clearSession() {
  KEYS.forEach((key) => localStorage.removeItem(key));
}
