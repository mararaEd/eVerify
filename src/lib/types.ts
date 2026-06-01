export type OfficerRole = "admin" | "officer";
export type OfficerStatus = "active" | "inactive";
export type EntityType = "doctor" | "clinic" | "diagnostic_center";
export type ApplicationType = "new" | "renewal";
export type ApplicationStatus = "pending" | "verified" | "rejected";

export interface DocumentMeta {
  name: string;
  filename: string;
  size: number;
  type: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: OfficerRole;
  status: OfficerStatus;
}

export interface ApplicationRecord {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  entityType: EntityType;
  applicationType: ApplicationType;
  status: ApplicationStatus;
  documents: DocumentMeta[];
  reviewedAt: string | null;
  reviewedBy: string | null;
  createdAt: string;
  updatedAt: string;
}
