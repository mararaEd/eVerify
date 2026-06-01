import type { EntityType } from "./types";

/** Display names for required / typical uploads by entity type */
export const requiredDocumentsByEntity: Record<EntityType, string[]> = {
  doctor: ["Professional License"],
  clinic: ["Facility License", "Business Registration"],
  diagnostic_center: ["Facility License", "Diagnostic Center Permit"],
};

export const DOCTOR_LICENSE_FILE = {
  displayName: "Professional License.pdf",
  filename: "Professional_License.pdf",
} as const;

const LEGACY_DOCTOR_PATTERNS = [
  /medical\s*degree/i,
  /medical_degree/i,
];

export function isLegacyDoctorMedicalDegree(
  name?: string,
  filename?: string
): boolean {
  return LEGACY_DOCTOR_PATTERNS.some(
    (p) => p.test(name ?? "") || p.test(filename ?? "")
  );
}

/** Normalize stored doctor document metadata to Professional License */
export function normalizeDoctorDocumentMeta(doc: {
  name: string;
  filename: string;
  size: number;
  type: string;
}) {
  if (!isLegacyDoctorMedicalDegree(doc.name, doc.filename)) {
    return doc;
  }
  return {
    ...doc,
    name: DOCTOR_LICENSE_FILE.displayName,
    filename: DOCTOR_LICENSE_FILE.filename,
  };
}
