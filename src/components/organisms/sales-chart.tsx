"use client";

import { memo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartColumn } from "lucide-react";
import { ChartTooltip, type ChartTooltipProps } from "@/components/atoms/chart-tooltip";
import { cn } from "@/lib/utils";
import { formatBDT, formatCompactBDT } from "@/lib/sales-utils";
import type { ChartType, SalesData } from "@/types/sales";

const DEFAULT_CHART_HEIGHT = 320;

const CHART_COLORS = [
  "#4f46e5",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#06b6d4",
  "#84cc16",
  "#ec4899",
] as const;

const AXIS_TICK = { fill: "#64748b", fontSize: 11 } as const;
const AXIS_TICK_SMALL = { fill: "#64748b", fontSize: 11 } as const;
const GRID_STROKE = "#e2e8f0";
const LEGEND_STYLE = { fontSize: 12, color: "#475569" } as const;

/** "January" -> "Jan" so all 12 month ticks fit on small screens. */
function formatMonthTick(month: string): string {
  return month.slice(0, 3);
}

function renderSalesTooltip(props: ChartTooltipProps) {
  return (
    <ChartTooltip
      active={props.active}
      label={props.label}
      payload={props.payload}
      valueFormatter={formatBDT}
    />
  );
}

interface ChartProps {
  data: readonly SalesData[];
  height?: number;
  className?: string;
}

function ChartEmptyState({ height }: { height: number }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 text-center"
      style={{ height }}
    >
      <ChartColumn className="h-8 w-8 text-slate-400" aria-hidden="true" />
      <p className="text-sm font-medium text-slate-700">
        No sales data to display
      </p>
      <p className="max-w-xs text-xs text-slate-500">
        There are no monthly records for the current selection.
      </p>
    </div>
  );
}

function hasData(data: readonly SalesData[]): boolean {
  return data.length > 0;
}

/** Monthly sales as vertical bars. */
export function SalesBarChart({
  data,
  height = DEFAULT_CHART_HEIGHT,
  className,
}: ChartProps) {
  if (!hasData(data)) {
    return <ChartEmptyState height={height} />;
  }

  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={[...data]}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={GRID_STROKE} />
          <XAxis
            dataKey="month"
            tickFormatter={formatMonthTick}
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            interval="preserveStartEnd"
            minTickGap={8}
          />
          <YAxis
            tickFormatter={formatCompactBDT}
            tick={AXIS_TICK_SMALL}
            tickLine={false}
            axisLine={false}
            width={70}
          />
          <Tooltip
            content={renderSalesTooltip}
            cursor={{ fill: "#f1f5f9" }}
          />
          <Legend
            verticalAlign="top"
            align="right"
            height={28}
            iconType="circle"
            iconSize={8}
            wrapperStyle={LEGEND_STYLE}
          />
          <Bar
            dataKey="sales"
            name="Sales (BDT)"
            fill="#4f46e5"
            radius={[6, 6, 0, 0]}
            maxBarSize={44}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Monthly sales as a smoothed line chart. */
export function SalesLineChart({
  data,
  height = DEFAULT_CHART_HEIGHT,
  className,
}: ChartProps) {
  if (!hasData(data)) {
    return <ChartEmptyState height={height} />;
  }

  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={[...data]}
          margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={GRID_STROKE} />
          <XAxis
            dataKey="month"
            tickFormatter={formatMonthTick}
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            interval="preserveStartEnd"
            minTickGap={8}
          />
          <YAxis
            tickFormatter={formatCompactBDT}
            tick={AXIS_TICK_SMALL}
            tickLine={false}
            axisLine={false}
            width={70}
          />
          <Tooltip
            content={renderSalesTooltip}
            cursor={{ stroke: "#cbd5e1", strokeWidth: 1 }}
          />
          <Legend
            verticalAlign="top"
            align="right"
            height={28}
            iconType="circle"
            iconSize={8}
            wrapperStyle={LEGEND_STYLE}
          />
          <Line
            type="monotone"
            dataKey="sales"
            name="Sales (BDT)"
            stroke="#4f46e5"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "#4f46e5", strokeWidth: 0 }}
            activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Share of annual sales per month as a donut chart. */
export function SalesPieChart({
  data,
  height = DEFAULT_CHART_HEIGHT,
  className,
}: ChartProps) {
  if (!hasData(data)) {
    return <ChartEmptyState height={height} />;
  }

  const chartData = [...data];

  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={renderSalesTooltip} />
          <Legend
            verticalAlign="bottom"
            align="center"
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ ...LEGEND_STYLE, fontSize: 11 }}
          />
          <Pie
            data={chartData}
            dataKey="sales"
            nameKey="month"
            cx="50%"
            cy="42%"
            innerRadius="44%"
            outerRadius="66%"
            paddingAngle={2}
            stroke="#ffffff"
            strokeWidth={2}
          >
            {chartData.map((record, index) => (
              <Cell
                key={record.month}
                fill={CHART_COLORS[index % CHART_COLORS.length]}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export interface SalesChartProps {
  data: readonly SalesData[];
  chartType: ChartType;
  title?: string;
  description?: string;
  className?: string;
}

/**
 * Card shell that renders the selected chart for any list of monthly sales
 * records. State-free: pass data and chart type from the parent. Memoised so
 * parent re-renders that do not change the derived data or chart type (for
 * example, typing an invalid threshold) do not re-render Recharts.
 */
export const SalesChart = memo(function SalesChart({
  data,
  chartType,
  title = "Monthly Sales",
  description = "Monthly sales revenue in Bangladeshi Taka (BDT).",
  className,
}: SalesChartProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6",
        className,
      )}
    >
      <header className="mb-5 flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <ChartColumn className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          <p className="mt-0.5 text-sm text-slate-500">{description}</p>
        </div>
      </header>

      {chartType === "bar" ? (
        <SalesBarChart data={data} />
      ) : chartType === "line" ? (
        <SalesLineChart data={data} />
      ) : (
        <SalesPieChart data={data} />
      )}
    </section>
  );
});
