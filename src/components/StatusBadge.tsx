import { statusColors, statusLabels } from "@/lib/labels";

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        statusColors[status] || "bg-slate-100 text-slate-700 border-slate-200"
      }`}
    >
      {statusLabels[status] || status}
    </span>
  );
}
