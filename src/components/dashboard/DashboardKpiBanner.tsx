"use client";

interface DashboardKpiBannerProps {
  total: number;
  pending: number;
  rejected: number;
  activeOfficers: number;
  loading?: boolean;
}

const GLOW = {
  primary: { c: "rgba(0, 32, 69, 0.2)", m: "rgba(26, 54, 93, 0.08)" },
  amber: { c: "rgba(180, 83, 9, 0.18)", m: "rgba(245, 158, 11, 0.07)" },
  error: { c: "rgba(186, 26, 26, 0.18)", m: "rgba(239, 68, 68, 0.07)" },
  secondary: { c: "rgba(10, 108, 68, 0.2)", m: "rgba(10, 108, 68, 0.08)" },
} as const;

function KpiCell({
  label,
  value,
  hint,
  valueClassName = "text-primary",
  hintClassName = "text-on-surface-variant",
  glow = "primary",
}: {
  label: string;
  value: string | number;
  hint: string;
  valueClassName?: string;
  hintClassName?: string;
  glow?: keyof typeof GLOW;
}) {
  const { c, m } = GLOW[glow];

  return (
    <div className="kpi-banner__card group relative flex min-h-[108px] flex-col justify-center px-6 py-5">
      <div
        className="pointer-events-none absolute inset-0 z-0 scale-[1.7] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${c} 0%, ${m} 28%, transparent 58%)`,
        }}
      />
      <span className="relative z-10 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
        {label}
      </span>
      <span
        className={`relative z-10 mt-1 text-2xl font-bold tabular-nums md:text-3xl ${valueClassName}`}
      >
        {value}
      </span>
      <span
        className={`relative z-10 mt-1 text-xs opacity-0 transition-all duration-300 ease-out delay-100 translate-y-1 group-hover:opacity-90 group-hover:translate-y-0 ${hintClassName}`}
      >
        {hint}
      </span>
    </div>
  );
}

export function DashboardKpiBanner({
  total,
  pending,
  rejected,
  activeOfficers,
  loading,
}: DashboardKpiBannerProps) {
  const display = (n: number) => (loading ? "—" : n.toLocaleString());

  return (
    <section className="mb-8">
      <div className="kpi-banner overflow-hidden rounded-2xl border border-outline-variant shadow-sm">
        <div className="kpi-banner__grid grid grid-cols-1 divide-y divide-primary/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <KpiCell
            label="Total Applications"
            value={display(total)}
            hint="All submissions on record"
            glow="primary"
          />
          <KpiCell
            label="Pending Reviews"
            value={display(pending)}
            hint="Awaiting officer decision"
            valueClassName="text-amber-700"
            hintClassName="text-amber-800"
            glow="amber"
          />
          <KpiCell
            label="Rejected"
            value={display(rejected)}
            hint={rejected > 0 ? "May be eligible for appeal" : "No rejections"}
            valueClassName="text-error"
            hintClassName="text-error"
            glow="error"
          />
          <KpiCell
            label="Active Officers"
            value={display(activeOfficers)}
            hint="Licensed review staff"
            valueClassName="text-secondary"
            hintClassName="text-secondary"
            glow="secondary"
          />
        </div>
      </div>
    </section>
  );
}
