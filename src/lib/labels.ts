export const entityTypeLabels: Record<string, string> = {
  doctor: "Doctor",
  clinic: "Clinic",
  diagnostic_center: "Diagnostic Center",
};

export const applicationTypeLabels: Record<string, string> = {
  new: "New License",
  renewal: "Renewal",
};

export const statusLabels: Record<string, string> = {
  pending: "Pending",
  verified: "Verified",
  rejected: "Rejected",
};

export const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  verified: "bg-emerald-100 text-emerald-800 border-emerald-200",
  rejected: "bg-red-100 text-red-800 border-red-200",
};

export function formatDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
