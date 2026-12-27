"use client";

import { BarChart3, LineChart, PieChart, type LucideIcon } from "lucide-react";
import { Button } from "@/components/atoms/button";
import { cn } from "@/lib/utils";
import type { ChartType } from "@/types/sales";

const CHART_TYPE_OPTIONS: ReadonlyArray<{
  value: ChartType;
  label: string;
  icon: LucideIcon;
}> = [
  { value: "bar", label: "Bar", icon: BarChart3 },
  { value: "line", label: "Line", icon: LineChart },
  { value: "pie", label: "Pie", icon: PieChart },
];

export interface ChartTypeSelectorProps {
  value: ChartType;
  onChange: (chartType: ChartType) => void;
  className?: string;
}

/** Segmented control for switching between bar, line, and pie charts. */
export function ChartTypeSelector({
  value,
  onChange,
  className,
}: ChartTypeSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Select chart type"
      className={cn(
        "flex w-full rounded-xl border border-slate-200 bg-slate-50/60 p-1 sm:inline-flex sm:w-auto",
        className,
      )}
    >
      {CHART_TYPE_OPTIONS.map(({ value: option, label, icon: Icon }) => {
        const isSelected = option === value;

        return (
          <Button
            key={option}
            size="sm"
            variant={isSelected ? "primary" : "ghost"}
            aria-pressed={isSelected}
            onClick={() => onChange(option)}
            className="flex-1 sm:flex-none"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </Button>
        );
      })}
    </div>
  );
}
