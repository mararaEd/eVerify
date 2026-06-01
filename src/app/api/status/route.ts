import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toApplicationRecord } from "@/lib/applications";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  if (!q || q.length < 2) {
    return NextResponse.json(
      { error: "Search query must be at least 2 characters" },
      { status: 400 }
    );
  }

  const applications = await prisma.application.findMany({
    where: {
      OR: [
        { email: { contains: q } },
        { name: { contains: q } },
      ],
    },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return NextResponse.json({
    results: applications.map((app) => {
      const record = toApplicationRecord(app);
      return {
        id: record.id,
        name: record.name,
        email: record.email,
        entityType: record.entityType,
        applicationType: record.applicationType,
        status: record.status,
        createdAt: record.createdAt,
        reviewedAt: record.reviewedAt,
      };
    }),
  });
}
