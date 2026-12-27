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
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-slate-700"
        >
          Minimum monthly sales (BDT)
        </label>
        {showCount ? (
          <Badge variant={matchedCount === 0 ? "danger" : "primary"}>
            {matchedCount} of {totalCount} months
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="flex-1">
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
          className="shrink-0"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </Button>
      </div>

      <p
        id={messageId}
        role={hasError ? "alert" : undefined}
        className={cn(
          "text-xs",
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
