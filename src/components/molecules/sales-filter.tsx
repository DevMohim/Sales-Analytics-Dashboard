"use client";

import { useId } from "react";
import { RotateCcw } from "lucide-react";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";
import { cn } from "@/lib/utils";

export interface SalesFilterProps {
  /** Raw text currently entered in the threshold input. */
  value: string;
  /** Validation message to display, or null when the input is valid. */
  error?: string | null;
  /** Number of monthly records matching the current threshold. */
  matchedCount?: number;
  /** Total number of monthly records in the selected year. */
  totalCount?: number;
  onChange: (value: string) => void;
  onReset: () => void;
  className?: string;
}

/** Threshold input that filters monthly sales records by minimum revenue. */
export function SalesFilter({
  value,
  error = null,
  matchedCount,
  totalCount,
  onChange,
  onReset,
  className,
}: SalesFilterProps) {
  const inputId = useId();
  const messageId = useId();
  const hasError = Boolean(error);
  const showCount =
    typeof matchedCount === "number" && typeof totalCount === "number";
  const isResetDisabled = value.trim() === "";

  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex min-h-5 flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <label
          htmlFor={inputId}
          className="text-xs font-medium uppercase tracking-wide text-slate-500"
        >
          Minimum monthly sales (BDT)
        </label>
        {showCount ? (
          <Badge variant={matchedCount === 0 ? "danger" : "primary"}>
            {matchedCount} of {totalCount} months
          </Badge>
        ) : null}
      </div>

      <div className="mt-1.5 flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <Input
            id={inputId}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="e.g. 1000000"
            inputMode="decimal"
            autoComplete="off"
            invalid={hasError}
            aria-describedby={messageId}
          />
        </div>

        <Button
          variant="secondary"
          onClick={onReset}
          disabled={isResetDisabled}
          className="w-full shrink-0 sm:w-auto"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </Button>
      </div>

      <p
        id={messageId}
        role={hasError ? "alert" : undefined}
        className={cn(
          "mt-1.5 text-xs",
          hasError ? "text-red-600" : "text-slate-500",
        )}
      >
        {hasError
          ? error
          : "Only months with sales at or above this amount are shown."}
      </p>
    </div>
  );
}
