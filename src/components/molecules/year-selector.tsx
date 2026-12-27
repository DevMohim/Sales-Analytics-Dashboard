"use client";

import { Button } from "@/components/atoms/button";
import { cn } from "@/lib/utils";
import type { SalesYear } from "@/types/sales";

export interface YearSelectorProps {
  years: readonly SalesYear[];
  value: SalesYear;
  onChange: (year: SalesYear) => void;
  className?: string;
}

/** Segmented control for choosing the dashboard's sales year. */
export function YearSelector({
  years,
  value,
  onChange,
  className,
}: YearSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Select sales year"
      className={cn(
        "flex w-full rounded-xl border border-slate-200 bg-slate-50/60 p-1 sm:inline-flex sm:w-auto",
        className,
      )}
    >
      {years.map((year) => {
        const isSelected = year === value;

        return (
          <Button
            key={year}
            size="sm"
            variant={isSelected ? "primary" : "ghost"}
            aria-pressed={isSelected}
            onClick={() => onChange(year)}
            className="min-w-16 flex-1 sm:flex-none"
          >
            {year}
          </Button>
        );
      })}
    </div>
  );
}
