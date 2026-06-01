import { PrismaClient } from "@prisma/client";
import { rename } from "fs/promises";
import path from "path";
import {
  DOCTOR_LICENSE_FILE,
  normalizeDoctorDocumentMeta,
} from "../src/lib/document-labels";

const prisma = new PrismaClient();
const UPLOADS_DIR = path.join(process.cwd(), "uploads");

async function main() {
  await prisma.officer.deleteMany();
  await prisma.application.deleteMany();

  await prisma.officer.createMany({
    data: [
      {
        name: "Admin User",
        email: "admin@efda.gov.et",
        password: "admin123",
        role: "admin",
        status: "active",
      },
      {
        name: "Officer Abebe",
        email: "officer@efda.gov.et",
        password: "officer123",
        role: "officer",
        status: "active",
      },
      {
        name: "Officer Sara",
        email: "sara@efda.gov.et",
        password: "officer123",
        role: "officer",
        status: "inactive",
      },
    ],
  });

  await prisma.application.createMany({
    data: [
      {
        id: "APP-0001-2026",
        name: "Dr. Helen Tadesse",
        email: "helen.tadesse@example.com",
        phone: "+251911000001",
        entityType: "doctor",
        applicationType: "new",
        status: "verified",
        documents: JSON.stringify([
          {
            name: "Professional License.pdf",
            filename: "Professional_License.pdf",
            size: 245000,
            type: "application/pdf",
          },
        ]),
        reviewedAt: new Date("2026-01-15"),
        reviewedBy: "Officer Abebe",
      },
      {
        id: "APP-0002-2026",
        name: "Bole Diagnostic Center",
        email: "info@bolediagnostic.et",
        phone: "+251911000002",
        entityType: "diagnostic_center",
        applicationType: "renewal",
        status: "pending",
        documents: JSON.stringify([
          {
            name: "Facility License.pdf",
            filename: "Facility_License.pdf",
            size: 180000,
            type: "application/pdf",
          },
        ]),
      },
      {
        id: "APP-0003-2026",
        name: "Sunrise Clinic",
        email: "contact@sunriseclinic.et",
        entityType: "clinic",
        applicationType: "new",
        status: "rejected",
        documents: JSON.stringify([]),
        reviewedAt: new Date("2026-02-01"),
        reviewedBy: "Officer Abebe",
      },
    ],
  });

  const doctorApps = await prisma.application.findMany({
    where: { entityType: "doctor" },
  });

  for (const app of doctorApps) {
    const docs = JSON.parse(app.documents || "[]") as {
      name: string;
      filename: string;
      size: number;
      type: string;
    }[];

    let changed = false;
    const normalized = docs.map((doc) => {
      const next = normalizeDoctorDocumentMeta(doc);
      if (next.name !== doc.name || next.filename !== doc.filename) changed = true;
      return next;
    });

    if (changed) {
      await prisma.application.update({
        where: { id: app.id },
        data: { documents: JSON.stringify(normalized) },
      });
    }

    const uploadDir = path.join(UPLOADS_DIR, app.id);
    for (const doc of normalized) {
      if (doc.filename !== DOCTOR_LICENSE_FILE.filename) continue;
      const target = path.join(uploadDir, DOCTOR_LICENSE_FILE.filename);
      for (const legacy of [
        "Medical_Degree.pdf",
        "Medical Degree.pdf",
        "medical_degree.pdf",
      ]) {
        const legacyPath = path.join(uploadDir, legacy);
        try {
          await rename(legacyPath, target);
          break;
        } catch {
          /* file may not exist */
        }
      }
    }
  }

  console.log("Seed completed.");
  console.log("Admin: admin@efda.gov.et / admin123");
  console.log("Officer: officer@efda.gov.et / officer123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
