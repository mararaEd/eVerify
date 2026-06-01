import type { AuthUser } from "./types";

const AUTH_KEY = "efda_auth_user";

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user: AuthUser | null) {
  if (typeof window === "undefined") return;
  if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  else localStorage.removeItem(AUTH_KEY);
}

export function authHeaders(user: AuthUser | null): HeadersInit {
  if (!user) return {};
  return { "x-officer": JSON.stringify(user) };
}

export async function apiFetch(
  url: string,
  options: RequestInit = {},
  user?: AuthUser | null
) {
  const stored = user ?? getStoredUser();
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      ...authHeaders(stored),
    },
  });
}
