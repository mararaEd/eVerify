import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { AuthUser } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body as { email?: string; password?: string };

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const officer = await prisma.officer.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!officer || officer.password !== password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    if (officer.status !== "active") {
      return NextResponse.json({ error: "Account is inactive" }, { status: 403 });
    }

    const user: AuthUser = {
      id: officer.id,
      name: officer.name,
      email: officer.email,
      role: officer.role as AuthUser["role"],
      status: officer.status as AuthUser["status"],
    };

    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
