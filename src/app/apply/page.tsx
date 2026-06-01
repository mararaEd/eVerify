"use client";

import { useState } from "react";
import Link from "next/link";
import { Shield, Upload, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import {
  requiredDocumentsByEntity,
  DOCTOR_LICENSE_FILE,
} from "@/lib/document-labels";
import type { EntityType } from "@/lib/types";

export default function ApplyPage() {
  const [submitted, setSubmitted] = useState(false);
  const [appId, setAppId] = useState("");
  const [loading, setLoading] = useState(false);
  const [entityType, setEntityType] = useState<EntityType | "">("");

  const documentHints =
    entityType && entityType in requiredDocumentsByEntity
      ? requiredDocumentsByEntity[entityType as EntityType]
      : [];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Submission failed");
        return;
      }
      setAppId(data.application.id);
      setSubmitted(true);
      toast.success("Application submitted successfully");
    } catch {
      toast.error("Failed to submit application");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4">
        <div className="card max-w-md text-center">
          <CheckCircle className="mx-auto h-14 w-14 text-accent" />
          <h2 className="mt-4 text-xl font-bold text-primary">Application Submitted</h2>
          <p className="mt-2 text-sm text-slate-500">
            Your application ID is <strong className="text-primary">{appId}</strong>.
            Save this ID to track your status on the public portal.
          </p>
          <Link href="/" className="btn-primary mt-6 inline-flex">
            Check Status
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-surface-border bg-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-bold text-primary">License Application</h1>
            <p className="text-xs text-slate-500">Submit a new or renewal application</p>
          </div>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-6 px-4 py-8">
        <div className="card space-y-4">
          <h2 className="font-semibold text-primary">Applicant Information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium">Full Name / Facility Name</label>
              <input name="name" className="input-field" required />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input name="email" type="email" className="input-field" required />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Phone (optional)</label>
              <input name="phone" type="tel" className="input-field" />
            </div>
          </div>
        </div>

        <div className="card space-y-4">
          <h2 className="font-semibold text-primary">Application Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Entity Type</label>
              <select
                name="entityType"
                className="select-field"
                required
                value={entityType}
                onChange={(e) => setEntityType(e.target.value as EntityType | "")}
              >
                <option value="">Select...</option>
                <option value="doctor">Doctor</option>
                <option value="clinic">Clinic</option>
                <option value="diagnostic_center">Diagnostic Center</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Application Type</label>
              <select name="applicationType" className="select-field" required>
                <option value="">Select...</option>
                <option value="new">New License</option>
                <option value="renewal">Renewal</option>
              </select>
            </div>
          </div>
        </div>

        <div className="card space-y-4">
          <h2 className="font-semibold text-primary">Supporting Documents</h2>
          {documentHints.length > 0 && (
            <div className="rounded-lg border border-surface-border bg-surface-container-low px-4 py-3">
              <p className="text-sm font-medium text-primary">Required documents</p>
              <ul className="mt-2 list-inside list-disc text-sm text-on-surface-variant">
                {documentHints.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
              {entityType === "doctor" && (
                <p className="mt-2 text-xs text-on-surface-variant">
                  Upload your license as{" "}
                  <strong>{DOCTOR_LICENSE_FILE.displayName}</strong> (not Medical Degree).
                </p>
              )}
            </div>
          )}
          <div className="rounded-lg border-2 border-dashed border-surface-border p-6 text-center">
            <Upload className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-2 text-sm text-slate-500">
              {entityType === "doctor"
                ? "Upload Professional License, ID, and other supporting files"
                : "Upload certificates, IDs, and other required documents"}
            </p>
            <input
              name="documents"
              type="file"
              multiple
              className="mt-4 w-full text-sm"
              accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <Link href="/" className="btn-secondary flex-1 text-center">
            Cancel
          </Link>
          <button type="submit" className="btn-primary flex-1" disabled={loading}>
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </div>
      </form>
    </div>
  );
}
