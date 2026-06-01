import { NextRequest } from "next/server";
import type { AuthUser } from "./types";

export function parseAuthHeader(request: NextRequest): AuthUser | null {
  const header = request.headers.get("x-officer");
  if (!header) return null;
  try {
    return JSON.parse(header) as AuthUser;
  } catch {
    return null;
  }
}

export function requireOfficer(request: NextRequest): AuthUser | { error: string; status: number } {
  const user = parseAuthHeader(request);
  if (!user) return { error: "Unauthorized", status: 401 };
  if (user.status !== "active") return { error: "Account inactive", status: 403 };
  return user;
}
