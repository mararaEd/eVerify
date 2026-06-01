/**
 * Tailwind class strings copied verbatim from designs/applicationMgmt.html
 */

export const applicationMgmtStyles = {
  pageTitle: "text-3xl font-bold text-[#003366]",
  pageTitleUnderline:
    "absolute bottom-0 left-0 w-16 h-1 bg-[#003366] rounded-full",
  pageSubtitle: "text-slate-500 mt-2 font-medium",
  filterSection: "bg-blue-50/30 p-6 rounded-xl border border-slate-200 mb-6",
  filterInput:
    "block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-[#003366] focus:border-[#003366] text-sm text-slate-900 shadow-sm placeholder:text-slate-400",
  filterSelect:
    "block w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-[#003366] focus:border-[#003366] text-sm text-slate-900 appearance-none shadow-sm cursor-pointer",
  filterIcon: "text-slate-400",
  filterButton:
    "bg-[#106B44] hover:bg-[#0d5939] text-white px-6 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm flex items-center gap-2",
  filterButtonIcon: "text-[18px] text-white",
  summaryLabel:
    "px-2 mb-4 flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-slate-400",
  summaryTotal: "text-slate-600",
  summaryDivider: "text-slate-200",
  summaryPending: "text-orange-600 flex items-center gap-1",
  summaryPendingDot: "w-1.5 h-1.5 rounded-full bg-orange-600",
  summaryVerified: "text-emerald-600 flex items-center gap-1",
  summaryVerifiedDot: "w-1.5 h-1.5 rounded-full bg-emerald-600",
  summaryRejected: "text-red-600 flex items-center gap-1",
  summaryRejectedDot: "w-1.5 h-1.5 rounded-full bg-red-600",
  listSection:
    "bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden",
  listRowBase:
    "p-6 border-b border-slate-100 border-l-[4px] hover:bg-slate-50 hover:shadow-md transition-all flex items-center justify-between cursor-pointer group even:bg-slate-50/30 last:border-b-0",
  listRowBorderPending: "border-l-orange-400",
  listRowBorderVerified: "border-l-emerald-500",
  listRowBorderRejected: "border-l-red-500",
  listName: "font-bold text-slate-800 text-lg leading-tight",
  listId: "text-slate-400 text-xs font-semibold mt-0.5",
  listMetaDot: "text-slate-300",
  listMetaText: "text-slate-500 text-xs font-medium",
  listChevron:
    "text-slate-300 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all",
  emptyWrap: "p-16 flex flex-col items-center justify-center text-center bg-slate-50/50",
  emptyIconWrap:
    "w-16 h-16 bg-white rounded-full shadow-sm border border-slate-100 flex items-center justify-center mb-4",
  emptyIcon: "text-slate-300 text-4xl",
  emptyTitle: "text-slate-800 font-bold text-lg",
  emptyText: "text-slate-400 text-sm max-w-xs mx-auto mt-1",
  clearFilters: "mt-6 text-[#003366] text-sm font-bold hover:underline",
} as const;

export function statusBadgeClasses(status: string) {
  switch (status) {
    case "verified":
      return {
        badge:
          "bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-[11px] font-bold border border-emerald-200 flex items-center gap-1.5 min-w-[100px] justify-center",
        icon: "check_circle",
        pulse: false,
        label: "Verified",
      };
    case "rejected":
      return {
        badge:
          "bg-gradient-to-br from-red-50 to-red-100 text-red-700 px-3 py-1.5 rounded-full text-[11px] font-bold border border-red-200 flex items-center gap-1.5 min-w-[100px] justify-center",
        icon: "cancel",
        pulse: false,
        label: "Rejected",
      };
    default:
      return {
        badge:
          "bg-gradient-to-br from-orange-50 to-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-[11px] font-bold border border-orange-200 flex items-center gap-1.5 min-w-[100px] justify-center animate-pulse-subtle",
        icon: "radio_button_checked",
        pulse: true,
        label: "Pending",
      };
  }
}

export function entityTypeBadgeClasses(entityType: string) {
  switch (entityType) {
    case "doctor":
      return {
        wrap: "flex items-center gap-1.5 bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-md text-[10px] font-bold",
        icon: "stethoscope",
        label: "DOCTOR",
      };
    case "clinic":
      return {
        wrap: "flex items-center gap-1.5 bg-purple-50 text-purple-600 px-2.5 py-0.5 rounded-md text-[10px] font-bold",
        icon: "apartment",
        label: "CLINIC",
      };
    case "diagnostic_center":
      return {
        wrap: "flex items-center gap-1.5 bg-teal-50 text-teal-600 px-2.5 py-0.5 rounded-md text-[10px] font-bold",
        icon: "biotech",
        label: "DIAGNOSTIC CENTER",
      };
    default:
      return {
        wrap: "flex items-center gap-1.5 bg-slate-50 text-slate-600 px-2.5 py-0.5 rounded-md text-[10px] font-bold",
        icon: "domain",
        label: entityType.toUpperCase(),
      };
  }
}

export function listRowBorderClass(status: string) {
  switch (status) {
    case "verified":
      return applicationMgmtStyles.listRowBorderVerified;
    case "rejected":
      return applicationMgmtStyles.listRowBorderRejected;
    default:
      return applicationMgmtStyles.listRowBorderPending;
  }
}
