import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";
import { generateApplicationId } from "@/lib/app-id";
import { toApplicationRecord } from "@/lib/applications";
import { requireOfficer } from "@/lib/auth";
import type { DocumentMeta } from "@/lib/types";
import {
  DOCTOR_LICENSE_FILE,
  isLegacyDoctorMedicalDegree,
} from "@/lib/document-labels";
import { sendApplicationReferenceToPartner } from "@/lib/external-api";

const UPLOADS_DIR = path.join(process.cwd(), "uploads");

export async function GET(request: NextRequest) {
  const auth = requireOfficer(request);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const entityType = searchParams.get("entityType");
  const applicationType = searchParams.get("applicationType");
  const status = searchParams.get("status");
  const search = searchParams.get("search")?.trim();

  const where: Record<string, unknown> = {};
  if (entityType) where.entityType = entityType;
  if (applicationType) where.applicationType = applicationType;
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { email: { contains: search } },
      { id: { contains: search } },
    ];
  }

  const applications = await prisma.application.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    applications: applications.map(toApplicationRecord),
  });
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const name = formData.get("name") as string | null;
    const email = formData.get("email") as string | null;
    const phone = (formData.get("phone") as string | null) || null;
    const entityType = formData.get("entityType") as string | null;
    const applicationType = formData.get("applicationType") as string | null;

    if (!name || !email || !entityType || !applicationType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const appId = await generateApplicationId();
    const uploadDir = path.join(UPLOADS_DIR, appId);
    await mkdir(uploadDir, { recursive: true });

    const documents: DocumentMeta[] = [];
    const files = formData.getAll("documents");

    for (const entry of files) {
      if (!(entry instanceof File) || entry.size === 0) continue;

      let displayName = entry.name;
      let safeName = entry.name.replace(/[^a-zA-Z0-9._-]/g, "_");

      if (
        entityType === "doctor" &&
        isLegacyDoctorMedicalDegree(displayName, safeName)
      ) {
        displayName = DOCTOR_LICENSE_FILE.displayName;
        safeName = DOCTOR_LICENSE_FILE.filename;
      }

      const buffer = Buffer.from(await entry.arrayBuffer());
      await writeFile(path.join(uploadDir, safeName), buffer);

      documents.push({
        name: displayName,
        filename: safeName,
        size: entry.size,
        type: entry.type || "application/octet-stream",
      });
    }

    const application = await prisma.application.create({
      data: {
        id: appId,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || null,
        entityType,
        applicationType,
        status: "pending",
        documents: JSON.stringify(documents),
      },
    });

    const record = toApplicationRecord(application);
    const partnerDelivery = await sendApplicationReferenceToPartner({
      applicationId: record.id,
      applicantEmail: record.email,
      applicantName: record.name,
      entityType: record.entityType,
      applicationType: record.applicationType,
    });

    return NextResponse.json(
      {
        application: record,
        partnerDelivery,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    );
  }
}
