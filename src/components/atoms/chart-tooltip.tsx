import { cn } from "@/lib/utils";
import { formatBDT } from "@/lib/sales-utils";

export type ChartTooltipValue =
  | number
  | string
  | ReadonlyArray<number | string>;

/** Minimal shape of a Recharts tooltip payload entry used for rendering. */
export interface ChartTooltipEntry {
  name?: string | number;
  value?: ChartTooltipValue;
  color?: string;
}

export interface ChartTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: ReadonlyArray<ChartTooltipEntry>;
  /** Formats numeric values. Defaults to full BDT currency formatting. */
  valueFormatter?: (value: number) => string;
  className?: string;
}

function formatEntryValue(
  value: ChartTooltipEntry["value"],
  valueFormatter: (value: number) => string,
): string {
  if (typeof value === "number") {
    return valueFormatter(value);
  }

  if (typeof value === "string") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.join(", ");
  }

  return "—";
}

/** Custom Recharts tooltip styled to match the dashboard cards. */
export function ChartTooltip({
  active,
  label,
  payload,
  valueFormatter = formatBDT,
  className,
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const hasLabel = label !== undefined && label !== null && label !== "";

  return (
    <div
      className={cn(
        "min-w-40 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg",
        className,
      )}
    >
      {hasLabel ? (
        <p className="mb-1.5 text-xs font-semibold text-slate-900">{label}</p>
      ) : null}

      <ul className="space-y-1">
        {payload.map((entry, index) => (
          <li
            key={`${String(entry.name ?? "value")}-${index}`}
            className="flex items-center justify-between gap-4 text-xs"
          >
            <span className="flex items-center gap-1.5 text-slate-500">
              {entry.color ? (
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: entry.color }}
                  aria-hidden="true"
                />
              ) : null}
              {String(entry.name ?? "Sales")}
            </span>
            <span className="font-semibold tabular-nums text-slate-900">
              {formatEntryValue(entry.value, valueFormatter)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
