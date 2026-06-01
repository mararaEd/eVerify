"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardKpiBanner } from "@/components/dashboard/DashboardKpiBanner";
import { EntityTypeChart } from "@/components/dashboard/EntityTypeChart";
import { apiFetch } from "@/lib/api-client";
import { statusLabels } from "@/lib/labels";
import type { MonthlyEntityDatum } from "@/lib/chart-months";
import { emptyMonthlySeries } from "@/lib/chart-months";

const CHART_COLORS = ["#0a6c44", "#002045", "#86a0cd", "#f59e0b", "#ef4444"];

interface Stats {
  total: number;
  byStatus: Record<string, number>;
  byEntityType: Record<string, number>;
  byApplicationType: Record<string, number>;
  activeOfficers: number;
  monthlyByEntity: MonthlyEntityDatum[];
  chartYear: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch("/api/dashboard/stats")
      .then((r) => r.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      });
  }, []);

  const statusData = stats
    ? Object.entries(stats.byStatus).map(([key, value]) => ({
        name: statusLabels[key] || key,
        value,
      }))
    : [];

  return (
    <ProtectedRoute adminOnly>
      <div>
        <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Overview of license applications and verification activity
        </p>

        <div className="mt-6">
          <DashboardKpiBanner
            total={stats?.total ?? 0}
            pending={stats?.byStatus?.pending ?? 0}
            rejected={stats?.byStatus?.rejected ?? 0}
            activeOfficers={stats?.activeOfficers ?? 0}
            loading={loading}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="card lg:col-span-1">
            <h2 className="mb-4 font-semibold text-primary">By Status</h2>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <EntityTypeChart
            data={stats?.monthlyByEntity ?? emptyMonthlySeries()}
            chartYear={stats?.chartYear ?? new Date().getFullYear()}
            loading={loading}
          />
        </div>
      </div>
    </ProtectedRoute>
  );
}
