import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toApplicationRecord } from "@/lib/applications";
import { requireOfficer } from "@/lib/auth";
import { notifyApplicantOfDecision } from "@/lib/external-api";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireOfficer(request);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const application = await prisma.application.findUnique({
    where: { id: params.id },
  });

  if (!application) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ application: toApplicationRecord(application) });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireOfficer(request);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = await request.json();
  const { status } = body as { status?: string };

  if (status !== "verified" && status !== "rejected") {
    return NextResponse.json(
      { error: "Status must be verified or rejected" },
      { status: 400 }
    );
  }

  const application = await prisma.application.update({
    where: { id: params.id },
    data: {
      status,
      reviewedAt: new Date(),
      reviewedBy: auth.name,
    },
  });

  const record = toApplicationRecord(application);
  const notification = await notifyApplicantOfDecision({
    applicationId: record.id,
    applicantEmail: record.email,
    applicantName: record.name,
    status,
    reviewedBy: auth.name,
  });

  return NextResponse.json({
    application: record,
    notification,
  });
}
