"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import type { ApplicationRecord } from "@/lib/types";
import {
  entityTypeLabels,
  applicationTypeLabels,
  formatDate,
  statusLabels,
} from "@/lib/labels";
import { MaterialIcon } from "@/components/portal/MaterialIcon";
import { MouseGradientCard } from "@/components/portal/MouseGradientCard";
import { applicantInitials } from "@/lib/application-ui";

function detailStatusBadgeClass(status: string) {
  switch (status) {
    case "verified":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "rejected":
      return "bg-red-50 text-red-800 border-red-200";
    default:
      return "bg-orange-50 text-orange-800 border-orange-200";
  }
}

export default function ApplicationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [app, setApp] = useState<ApplicationRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const load = useCallback(async () => {
    const res = await apiFetch(`/api/applications/${id}`);
    if (!res.ok) {
      router.replace("/applications");
      return;
    }
    const data = await res.json();
    setApp(data.application);
    setLoading(false);
  }, [id, router]);

  useEffect(() => {
    load();
  }, [load]);

  async function updateStatus(status: "verified" | "rejected") {
    setUpdating(true);
    const res = await apiFetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setUpdating(false);
    if (!res.ok) {
      toast.error("Failed to update status");
      return;
    }
    const data = await res.json();
    setApp(data.application);
    const notified = data.notification?.sent;
    toast.success(
      status === "verified"
        ? notified
          ? "Application verified — applicant notified"
          : "Application verified"
        : notified
          ? "Application rejected — applicant notified"
          : "Application rejected"
    );
  }

  if (loading) {
    return <p className="py-16 text-center text-slate-500">Loading application...</p>;
  }

  if (!app) return null;

  const isPending = app.status === "pending";
  const isDecided = app.status === "verified" || app.status === "rejected";

  return (
    <div className="mx-auto w-full max-w-7xl">
      <Link
        href="/applications"
        className="mb-6 flex items-center text-sm font-medium text-teal-700 hover:text-teal-800"
      >
        <MaterialIcon name="arrow_back" className="mr-2 text-base" />
        Back to applications
      </Link>

      <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
            {applicantInitials(app.name)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{app.name}</h2>
            <p className="text-sm text-gray-500">{app.id}</p>
          </div>
        </div>
        <span
          className={`rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-wide ${detailStatusBadgeClass(app.status)}`}
        >
          {statusLabels[app.status] || app.status}
        </span>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MouseGradientCard
          gradientColor="rgba(5, 150, 105, 0.15)"
          topBorderClass="border-t-emerald-600"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50">
              <MaterialIcon name="person" className="text-lg text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-[#001E3C]">Application Details</h3>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                Applicant
              </h4>
              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-gray-500">Full Name</span>
                  <span className="text-sm font-medium text-gray-900">{app.name}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-gray-500">Email</span>
                  <span className="text-sm font-medium text-gray-900">{app.email}</span>
                </div>
                {app.phone && (
                  <div className="flex flex-col">
                    <span className="text-xs uppercase text-gray-500">Phone</span>
                    <span className="text-sm font-medium text-gray-900">{app.phone}</span>
                  </div>
                )}
              </div>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                Application
              </h4>
              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-gray-500">Entity Type</span>
                  <span className="text-sm font-medium text-gray-900">
                    {entityTypeLabels[app.entityType]}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-gray-500">Application Type</span>
                  <span className="text-sm font-medium text-gray-900">
                    {applicationTypeLabels[app.applicationType]}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-gray-500">Submitted</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatDate(app.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </MouseGradientCard>

        <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-6 shadow-sm border-t-[3px] border-t-blue-500">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
              <MaterialIcon name="schedule" className="text-lg text-blue-500" />
            </div>
            <h3 className="text-lg font-bold text-[#001E3C]">Status Timeline</h3>
          </div>
          <div className="relative space-y-8 pl-1 before:absolute before:inset-y-0 before:left-1 before:w-0.5 before:bg-slate-200">
            {isPending && (
              <div className="absolute left-1 top-0 h-[120px] w-0.5 bg-orange-300" />
            )}
            <div className="relative flex items-center gap-4">
              <div className="z-10 ml-0.5 h-2 w-2 rounded-full bg-green-600" />
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-900">
                  Application Submitted
                </span>
                <span className="text-xs text-gray-500">{formatDate(app.createdAt)}</span>
              </div>
            </div>
            {isPending ? (
              <div className="relative flex items-center gap-4">
                <div className="z-10 ml-0.5 h-2 w-2 rounded-full bg-orange-500 ring-4 ring-orange-100" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900">Under Review</span>
                  <span className="text-xs font-medium text-orange-600">Current Step</span>
                </div>
              </div>
            ) : (
              <div className="relative flex items-center gap-4">
                <div className="z-10 ml-0.5 h-2 w-2 rounded-full bg-green-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-900">Under Review</span>
                  <span className="text-xs text-gray-500">Completed</span>
                </div>
              </div>
            )}
            <div className="relative flex items-center gap-4">
              {isDecided ? (
                <div
                  className={`z-10 ml-[1px] h-2.5 w-2.5 rounded-full ${
                    app.status === "verified" ? "bg-emerald-600" : "bg-red-500"
                  }`}
                />
              ) : (
                <div className="z-10 ml-[1px] h-2.5 w-2.5 rounded-full border-2 border-slate-300 bg-white" />
              )}
              <div className="flex flex-col">
                <span
                  className={`text-sm font-medium ${isDecided ? "text-gray-900" : "text-gray-400"}`}
                >
                  Decision — {isDecided ? statusLabels[app.status] : "Pending"}
                </span>
                {app.reviewedAt && (
                  <span className="text-xs text-gray-500">{formatDate(app.reviewedAt)}</span>
                )}
                {app.reviewedBy && (
                  <span className="text-xs text-gray-400">By {app.reviewedBy}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <MouseGradientCard
          gradientColor="rgba(100, 116, 139, 0.15)"
          topBorderClass="border-t-slate-400"
          className="lg:col-span-2"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
              <MaterialIcon name="folder" className="text-lg text-slate-500" />
            </div>
            <h3 className="text-lg font-bold text-[#001E3C]">Uploaded Documents</h3>
          </div>
          {app.documents.length === 0 ? (
            <p className="text-sm text-gray-500">No documents uploaded.</p>
          ) : (
            app.documents.map((doc) => (
              <div
                key={doc.filename}
                className="flex items-center justify-between rounded-md border-b border-gray-100 px-2 py-3 transition-colors hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded bg-red-50">
                    <MaterialIcon name="picture_as_pdf" className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                    <p className="text-xs text-gray-400">
                      {(doc.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <a
                  href={`/api/files/${app.id}/${doc.filename}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Download
                </a>
              </div>
            ))
          )}
        </MouseGradientCard>
      </div>

      {isPending && (
        <div className="mb-8 w-full rounded-xl border border-slate-100 bg-emerald-50/30 p-6 shadow-sm border-t-[3px] border-t-emerald-600">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-400">
            Review Decision
          </h3>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => updateStatus("verified")}
              disabled={updating}
              className="flex flex-1 items-center justify-center rounded-lg bg-[#056d3b] py-3 font-semibold text-white transition-all hover:bg-green-800 disabled:opacity-50"
            >
              <MaterialIcon name="check_circle" className="mr-2" />
              Verify Application
            </button>
            <button
              type="button"
              onClick={() => updateStatus("rejected")}
              disabled={updating}
              className="flex flex-1 items-center justify-center rounded-lg border border-red-200 bg-white py-3 font-semibold text-red-600 transition-all hover:bg-red-50 disabled:opacity-50"
            >
              <MaterialIcon name="warning" className="mr-2" />
              Reject Application
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
