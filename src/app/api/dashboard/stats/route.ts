import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseAuthHeader } from "@/lib/auth";
import { emptyMonthlySeries } from "@/lib/chart-months";

export async function GET(request: NextRequest) {
  const user = parseAuthHeader(request);
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const applications = await prisma.application.findMany({
    select: {
      status: true,
      entityType: true,
      applicationType: true,
      createdAt: true,
    },
  });

  const year = new Date().getFullYear();
  const monthlyByEntity = emptyMonthlySeries();

  const byStatus: Record<string, number> = {};
  const byEntityType: Record<string, number> = {};
  const byApplicationType: Record<string, number> = {};

  for (const app of applications) {
    byStatus[app.status] = (byStatus[app.status] || 0) + 1;
    byEntityType[app.entityType] = (byEntityType[app.entityType] || 0) + 1;
    byApplicationType[app.applicationType] =
      (byApplicationType[app.applicationType] || 0) + 1;

    const created = new Date(app.createdAt);
    if (created.getFullYear() !== year) continue;
    const bucket = monthlyByEntity[created.getMonth()];
    if (app.entityType === "clinic") bucket.clinics += 1;
    else if (app.entityType === "diagnostic_center") bucket.diagnostic += 1;
    else if (app.entityType === "doctor") bucket.doctors += 1;
  }

  const activeOfficers = await prisma.officer.count({
    where: { status: "active" },
  });

  return NextResponse.json({
    total: applications.length,
    byStatus,
    byEntityType,
    byApplicationType,
    activeOfficers,
    monthlyByEntity,
    chartYear: year,
  });
}
