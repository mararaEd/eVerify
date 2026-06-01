import type { Application } from "@prisma/client";
import type { ApplicationRecord, DocumentMeta } from "./types";
import { normalizeDoctorDocumentMeta } from "./document-labels";

export function parseDocuments(json: string): DocumentMeta[] {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toApplicationRecord(app: Application): ApplicationRecord {
  let documents = parseDocuments(app.documents);
  if (app.entityType === "doctor") {
    documents = documents.map((doc) => normalizeDoctorDocumentMeta(doc));
  }

  return {
    id: app.id,
    name: app.name,
    email: app.email,
    phone: app.phone,
    entityType: app.entityType as ApplicationRecord["entityType"],
    applicationType: app.applicationType as ApplicationRecord["applicationType"],
    status: app.status as ApplicationRecord["status"],
    documents,
    reviewedAt: app.reviewedAt?.toISOString() ?? null,
    reviewedBy: app.reviewedBy,
    createdAt: app.createdAt.toISOString(),
    updatedAt: app.updatedAt.toISOString(),
  };
}
