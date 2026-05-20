const AUTH_KEY = "bw_admin_session";
const VALID_EMAIL = "own.sadman@gmail.com";
const VALID_PASS = "Sadman2010";

export function useAdminAuth() {
  function isLoggedIn(): boolean {
    return localStorage.getItem(AUTH_KEY) === "authenticated";
  }

  function login(email: string, password: string): boolean {
    if (email === VALID_EMAIL && password === VALID_PASS) {
      localStorage.setItem(AUTH_KEY, "authenticated");
      return true;
    }
    return false;
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
  }

  return { isLoggedIn, login, logout };
}
