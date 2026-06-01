"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { MonthlyEntityDatum } from "@/lib/chart-months";

/** Color A — Clinics (bottom segment) */
const COLOR_CLINICS = "#0a6c44";
/** Color B — Diagnostic centers (top of main stack) */
const COLOR_DIAGNOSTIC = "#1a365d";
/** Color C — Doctors (disintegrated bars above main stack) */
const COLOR_DOCTORS = "#ba1a1a";

/** One doctor = 1/10 of a main-scale Y-axis unit */
const DOCTOR_Y_SCALE = 10;

/** Gap between main stacked bar and doctor fragments (px) */
const SEPARATION_GAP_PX = 6;
/** Gap between individual doctor fragment bars (px) */
const FRAGMENT_GAP_PX = 3;
const MIN_FRAGMENT_PX = 2;

type ChartRow = MonthlyEntityDatum & {
  doctorsScaled: number;
};

interface DoctorBarShapeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: ChartRow;
}

/**
 * Draws N thin horizontal bars above the clinic/diagnostic stack.
 * Chart height uses doctorsScaled (= doctors / 10); each fragment = 1 doctor.
 */
function DisintegratedDoctorBar(props: DoctorBarShapeProps) {
  const { x = 0, y = 0, width = 0, height = 0, payload } = props;
  const count = payload?.doctors ?? 0;

  if (count <= 0 || width <= 0) return null;

  const drawTop = y;
  const drawBottom = y + height - SEPARATION_GAP_PX;
  const drawableHeight = drawBottom - drawTop;
  if (drawableHeight <= 0) return null;

  const totalFragmentGaps = FRAGMENT_GAP_PX * Math.max(0, count - 1);
  const fragmentHeight = Math.max(
    MIN_FRAGMENT_PX,
    (drawableHeight - totalFragmentGaps) / count
  );

  const lines: JSX.Element[] = [];

  for (let i = 0; i < count; i++) {
    const lineY =
      drawBottom - (i + 1) * fragmentHeight - i * FRAGMENT_GAP_PX;

    lines.push(
      <rect
        key={i}
        x={x}
        y={lineY}
        width={width}
        height={fragmentHeight}
        fill={COLOR_DOCTORS}
        rx={1}
        opacity={0.9}
      />
    );
  }

  return <g>{lines}</g>;
}

interface EntityTypeChartProps {
  data: MonthlyEntityDatum[];
  chartYear: number;
  loading?: boolean;
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { dataKey?: string; value?: number; payload?: ChartRow }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  const row = payload[0]?.payload;
  const items: { label: string; value: number; color: string }[] = [];

  if (row) {
    if (row.clinics > 0) {
      items.push({ label: "Clinics", value: row.clinics, color: COLOR_CLINICS });
    }
    if (row.diagnostic > 0) {
      items.push({
        label: "Diagnostic Centers",
        value: row.diagnostic,
        color: COLOR_DIAGNOSTIC,
      });
    }
    if (row.doctors > 0) {
      items.push({ label: "Doctors", value: row.doctors, color: COLOR_DOCTORS });
    }
  }

  if (items.length === 0) return null;

  return (
    <div className="rounded-lg border border-outline-variant bg-white px-3 py-2 text-sm shadow-md">
      <p className="mb-1 font-semibold text-primary">{label}</p>
      {items.map((item) => (
        <p key={item.label} className="text-on-surface-variant">
          <span
            className="mr-2 inline-block h-2 w-2 rounded-sm"
            style={{ backgroundColor: item.color }}
          />
          {item.label}: {item.value}
        </p>
      ))}
    </div>
  );
}

export function EntityTypeChart({ data, chartYear, loading }: EntityTypeChartProps) {
  const chartData = useMemo<ChartRow[]>(
    () =>
      data.map((row) => ({
        ...row,
        doctorsScaled: row.doctors / DOCTOR_Y_SCALE,
      })),
    [data]
  );

  const hasData = chartData.some(
    (d) => d.clinics > 0 || d.diagnostic > 0 || d.doctors > 0
  );

  return (
    <div className="card relative overflow-hidden p-4 md:p-6 lg:col-span-2">
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-headline-sm font-semibold text-primary">
            Applications by Entity Type
          </h2>
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-on-surface-variant">
          <div className="flex items-center gap-1.5">
            <div
              className="h-3 w-3 rounded-sm"
              style={{ backgroundColor: COLOR_CLINICS }}
            />
            <span>Clinics</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="h-3 w-3 rounded-sm"
              style={{ backgroundColor: COLOR_DIAGNOSTIC }}
            />
            <span>Diagnostic Centers</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex flex-col gap-px">
              <div className="h-0.5 w-3" style={{ backgroundColor: COLOR_DOCTORS }} />
              <div className="h-0.5 w-3" style={{ backgroundColor: COLOR_DOCTORS }} />
              <div className="h-0.5 w-3" style={{ backgroundColor: COLOR_DOCTORS }} />
            </div>
            <span>Doctors</span>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex h-72 items-center justify-center text-sm text-on-surface-variant">
          Loading chart data…
        </div>
      ) : !hasData ? (
        <div className="flex h-72 items-center justify-center rounded-lg bg-surface-container-low text-sm text-on-surface-variant">
          No applications recorded for {chartYear}
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <BarChart
            data={chartData}
            margin={{ top: 16, right: 8, left: 0, bottom: 4 }}
            barCategoryGap="18%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#43474e" }}
              axisLine={{ stroke: "#c4c6cf" }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              domain={[0, "auto"]}
              tick={{ fontSize: 11, fill: "#43474e" }}
              tickFormatter={(value) =>
                Number.isInteger(value) ? String(value) : ""
              }
              axisLine={{ stroke: "#c4c6cf" }}
              tickLine={false}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ fill: "rgba(0, 32, 69, 0.04)" }}
            />
            <Legend
              wrapperStyle={{ fontSize: 12 }}
              payload={[
                { value: "Clinics", type: "square", color: COLOR_CLINICS },
                {
                  value: "Diagnostic Centers",
                  type: "square",
                  color: COLOR_DIAGNOSTIC,
                },
                { value: "Doctors", type: "line", color: COLOR_DOCTORS },
              ]}
            />
            <Bar
              dataKey="clinics"
              name="clinics"
              stackId="main"
              fill={COLOR_CLINICS}
            />
            <Bar
              dataKey="diagnostic"
              name="diagnostic"
              stackId="main"
              fill={COLOR_DIAGNOSTIC}
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="doctorsScaled"
              name="doctors"
              stackId="main"
              fill="transparent"
              stroke="none"
              isAnimationActive={false}
              shape={(props: DoctorBarShapeProps) => (
                <DisintegratedDoctorBar {...props} />
              )}
              legendType="none"
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
