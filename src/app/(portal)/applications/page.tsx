"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api-client";
import type { ApplicationRecord } from "@/lib/types";
import { applicationTypeLabels, formatDate } from "@/lib/labels";
import { MaterialIcon } from "@/components/portal/MaterialIcon";
import { summarizeApplications } from "@/lib/application-ui";
import { PortalSelect, type SelectOption } from "@/components/portal/PortalSelect";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [entityType, setEntityType] = useState("");
  const [applicationType, setApplicationType] = useState("");
  const [status, setStatus] = useState("");

  const [appliedSearch, setAppliedSearch] = useState("");
  const [appliedEntityType, setAppliedEntityType] = useState("");
  const [appliedApplicationType, setAppliedApplicationType] = useState("");
  const [appliedStatus, setAppliedStatus] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (appliedSearch) params.set("search", appliedSearch);
    if (appliedEntityType) params.set("entityType", appliedEntityType);
    if (appliedApplicationType) params.set("applicationType", appliedApplicationType);
    if (appliedStatus) params.set("status", appliedStatus);

    const res = await apiFetch(`/api/applications?${params}`);
    const data = await res.json();
    setApplications(data.applications || []);
    setLoading(false);
  }, [appliedSearch, appliedEntityType, appliedApplicationType, appliedStatus]);

  useEffect(() => {
    load();
  }, [load]);

  function applyFilters() {
    setAppliedSearch(search);
    setAppliedEntityType(entityType);
    setAppliedApplicationType(applicationType);
    setAppliedStatus(status);
  }

  function clearFilters() {
    setSearch("");
    setEntityType("");
    setApplicationType("");
    setStatus("");
    setAppliedSearch("");
    setAppliedEntityType("");
    setAppliedApplicationType("");
    setAppliedStatus("");
  }

  const entityOptions: SelectOption[] = [
    { value: "", label: "All entities" },
    { value: "doctor", label: "Doctor" },
    { value: "clinic", label: "Clinic" },
    { value: "diagnostic_center", label: "Diagnostic Center" },
  ];

  const typeOptions: SelectOption[] = [
    { value: "", label: "All types" },
    { value: "new", label: "New License" },
    { value: "renewal", label: "Renewal" },
  ];

  const statusOptions: SelectOption[] = [
    { value: "", label: "All statuses" },
    { value: "pending", label: "Pending" },
    { value: "verified", label: "Verified" },
    { value: "rejected", label: "Rejected" },
  ];

  const summary = summarizeApplications(applications);
  const hasActiveFilters =
    appliedSearch || appliedEntityType || appliedApplicationType || appliedStatus;

  function rowBorderClass(currentStatus: string) {
    if (currentStatus === "verified") return "border-l-emerald-500";
    if (currentStatus === "rejected") return "border-l-red-500";
    return "border-l-orange-400";
  }

  function statusBadge(currentStatus: string) {
    if (currentStatus === "verified") {
      return {
        wrap:
          "bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-[11px] font-bold border border-emerald-200 flex items-center gap-1.5 min-w-[100px] justify-center",
        icon: "check_circle",
        iconClass: "text-[14px] text-emerald-700",
        label: "Verified",
      };
    }
    if (currentStatus === "rejected") {
      return {
        wrap:
          "bg-gradient-to-br from-red-50 to-red-100 text-red-700 px-3 py-1.5 rounded-full text-[11px] font-bold border border-red-200 flex items-center gap-1.5 min-w-[100px] justify-center",
        icon: "cancel",
        iconClass: "text-[14px] text-red-700",
        label: "Rejected",
      };
    }
    return {
      wrap:
        "bg-gradient-to-br from-orange-50 to-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-[11px] font-bold border border-orange-200 flex items-center gap-1.5 min-w-[100px] justify-center animate-pulse-subtle",
      icon: "radio_button_checked",
      iconClass: "text-[14px] text-orange-700",
      label: "Pending",
    };
  }

  function entityBadge(entity: string) {
    if (entity === "doctor") {
      return {
        wrap: "flex items-center gap-1.5 bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-md text-[10px] font-bold",
        icon: "stethoscope",
        iconClass: "text-[14px] text-blue-600",
        label: "DOCTOR",
      };
    }
    if (entity === "clinic") {
      return {
        wrap: "flex items-center gap-1.5 bg-purple-50 text-purple-600 px-2.5 py-0.5 rounded-md text-[10px] font-bold",
        icon: "apartment",
        iconClass: "text-[14px] text-purple-600",
        label: "CLINIC",
      };
    }
    if (entity === "diagnostic_center") {
      return {
        wrap: "flex items-center gap-1.5 bg-teal-50 text-teal-600 px-2.5 py-0.5 rounded-md text-[10px] font-bold",
        icon: "biotech",
        iconClass: "text-[14px] text-teal-600",
        label: "DIAGNOSTIC CENTER",
      };
    }
    return {
      wrap: "flex items-center gap-1.5 bg-slate-50 text-slate-600 px-2.5 py-0.5 rounded-md text-[10px] font-bold",
      icon: "domain",
      iconClass: "text-[14px] text-slate-600",
      label: entity.toUpperCase(),
    };
  }

  return (
    <div className="max-w-7xl text-slate-900">
      <header className="mb-8">
        <div className="relative inline-block pb-2">
          <h2 className="text-3xl font-bold text-[#003366]">Applications</h2>
          <div className="absolute bottom-0 left-0 w-16 h-1 rounded-full bg-[#003366]" />
        </div>
        <p className="mt-2 font-medium text-slate-500">
          Review and manage healthcare license applications
        </p>
      </header>

      <section className="mb-6 rounded-xl border border-slate-200 bg-blue-50/30 p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative min-w-[300px] flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <MaterialIcon name="search" className="text-[20px] text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-[#003366] focus:outline-none focus:ring-2 focus:ring-[#003366]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            />
          </div>

          <div className="relative w-44">
            <span className="absolute left-3 top-1/2 -translate-y-1/2">
              <MaterialIcon name="domain" className="text-[18px] text-slate-400" />
            </span>
            <PortalSelect
              ariaLabel="Entity type filter"
              value={entityType}
              options={entityOptions}
              onChange={setEntityType}
            />
          </div>

          <div className="relative w-44">
            <span className="absolute left-3 top-1/2 -translate-y-1/2">
              <MaterialIcon name="category" className="text-[18px] text-slate-400" />
            </span>
            <PortalSelect
              ariaLabel="Application type filter"
              value={applicationType}
              options={typeOptions}
              onChange={setApplicationType}
            />
          </div>

          <div className="relative w-44">
            <span className="absolute left-3 top-1/2 -translate-y-1/2">
              <MaterialIcon name="verified" className="text-[18px] text-slate-400" />
            </span>
            <PortalSelect
              ariaLabel="Status filter"
              value={status}
              options={statusOptions}
              onChange={setStatus}
            />
          </div>

          <button
            type="button"
            onClick={applyFilters}
            className="flex items-center gap-2 rounded-lg bg-[#106B44] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0d5939]"
          >
            <MaterialIcon name="filter_alt" className="text-[18px] text-white" />
            Apply Filters
          </button>
        </div>
      </section>

      <div className="mb-4 flex items-center gap-4 px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
        <span>Applications Summary:</span>
        <div className="flex items-center gap-3">
          <span className="text-slate-600">{summary.total} Total</span>
          <span className="text-slate-200">|</span>
          <span className="flex items-center gap-1 text-orange-600">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-600" />
            {summary.pending} Pending
          </span>
          <span className="text-slate-200">|</span>
          <span className="flex items-center gap-1 text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            {summary.verified} Verified
          </span>
          <span className="text-slate-200">|</span>
          <span className="flex items-center gap-1 text-red-600">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
            {summary.rejected} Rejected
          </span>
        </div>
      </div>

      <hr className="mb-6 border-slate-200" />

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <p className="p-16 text-center text-sm font-medium text-slate-500">
            Loading applications...
          </p>
        ) : applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-slate-50/50 p-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-slate-100 bg-white shadow-sm">
              <MaterialIcon name="search_off" className="text-4xl text-slate-300" />
            </div>
            <h4 className="text-lg font-bold text-slate-800">No results found</h4>
            <p className="mx-auto mt-1 max-w-xs text-sm text-slate-400">
              Try adjusting your search terms or filter settings to find what
              you&apos;re looking for.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 text-sm font-bold text-[#003366] hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          applications.map((app) => {
            const currentStatusBadge = statusBadge(app.status);
            const currentEntityBadge = entityBadge(app.entityType);

            return (
              <Link
                key={app.id}
                href={`/applications/${app.id}`}
                className={`group flex cursor-pointer items-center justify-between border-b border-slate-100 border-l-[4px] p-6 transition-all hover:bg-slate-50 hover:shadow-md even:bg-slate-50/30 last:border-b-0 ${rowBorderClass(app.status)}`}
              >
                <div className="flex flex-1 items-center gap-6">
                  <div className={currentStatusBadge.wrap}>
                    <MaterialIcon name={currentStatusBadge.icon} className={currentStatusBadge.iconClass} />
                    {currentStatusBadge.label}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold leading-tight text-slate-800">{app.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-slate-400">{app.id}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={currentEntityBadge.wrap}>
                        <MaterialIcon name={currentEntityBadge.icon} className={currentEntityBadge.iconClass} />
                        {currentEntityBadge.label}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-medium text-slate-500">
                        {applicationTypeLabels[app.applicationType]}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-medium text-slate-500">
                        {formatDate(app.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
                <MaterialIcon
                  name="chevron_right"
                  className="translate-x-2 text-slate-300 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                />
              </Link>
            );
          })
        )}
      </section>
    </div>
  );
}
