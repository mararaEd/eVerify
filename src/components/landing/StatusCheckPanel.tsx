"use client";

import { useState } from "react";
import { MaterialIcon } from "./MaterialIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { entityTypeLabels, applicationTypeLabels, formatDate } from "@/lib/labels";

interface StatusResult {
  id: string;
  name: string;
  email: string;
  entityType: string;
  applicationType: string;
  status: string;
  createdAt: string;
  reviewedAt: string | null;
}

export function StatusCheckPanel({ variant = "landing" }: { variant?: "landing" | "modal" }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<StatusResult[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/status?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Search failed");
        setResults([]);
      } else {
        setResults(data.results);
      }
    } catch {
      setError("Unable to search. Please try again.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  const wrapperClass =
    variant === "modal"
      ? ""
      : "rounded-xl border border-outline-variant bg-surface-container-lowest p-lg shadow-xl md:p-xl";

  return (
    <div className={wrapperClass}>
      {variant === "landing" && (
        <div className="mb-md flex items-start gap-md">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-surface-container">
            <MaterialIcon name="search" className="text-primary" />
          </div>
          <div>
            <h2 className="text-headline-sm font-semibold text-primary">
              Public Registry Status Check
            </h2>
            <p className="mt-xs text-body-sm text-on-surface-variant">
              Search by applicant name or email to check application status.
            </p>
          </div>
        </div>
      )}
      {variant === "modal" && (
        <p className="mb-md text-body-sm text-on-surface-variant">
          Search by applicant name or email to check application status in the public
          registry.
        </p>
      )}

      <form onSubmit={handleSearch} className="flex flex-col gap-md sm:flex-row">
        <div className="relative flex-1">
          <MaterialIcon
            name="person_search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-outline"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter name or email..."
            className="w-full rounded-lg border border-outline-variant bg-white py-md pl-10 pr-md text-body-sm text-on-surface placeholder:text-outline focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
            minLength={2}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-sm rounded-lg bg-secondary px-xl py-md text-label-md font-semibold text-on-secondary transition-all hover:opacity-90 disabled:opacity-50 sm:shrink-0"
        >
          {loading ? "Searching..." : "Check Status"}
          {!loading && <MaterialIcon name="arrow_forward" className="text-lg" />}
        </button>
      </form>

      {error && (
        <p className="mt-md text-body-sm text-error">{error}</p>
      )}

      {searched && !loading && (
        <div className="mt-lg">
          {results.length === 0 ? (
            <p className="rounded-lg bg-surface-container-low px-md py-lg text-center text-body-sm text-on-surface-variant">
              No applications found matching your search.
            </p>
          ) : (
            <ul className="space-y-sm">
              {results.map((r) => (
                <li
                  key={r.id}
                  className="flex flex-col gap-md rounded-lg border border-outline-variant bg-white p-md sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold text-on-surface">{r.name}</p>
                    <p className="text-body-sm text-on-surface-variant">{r.id}</p>
                    <p className="mt-xs text-label-sm text-outline">
                      {entityTypeLabels[r.entityType]} ·{" "}
                      {applicationTypeLabels[r.applicationType]}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-xs sm:items-end">
                    <StatusBadge status={r.status} />
                    <p className="text-label-sm text-on-surface-variant">
                      Submitted {formatDate(r.createdAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
