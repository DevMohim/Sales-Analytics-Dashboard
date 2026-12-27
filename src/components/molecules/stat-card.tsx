import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const statCardAccents = {
  indigo: "bg-indigo-50 text-indigo-600",
  emerald: "bg-emerald-50 text-emerald-600",
  slate: "bg-slate-100 text-slate-600",
} as const;

export type StatCardAccent = keyof typeof statCardAccents;

export interface StatCardProps {
  /** Short metric name, e.g. "Total Revenue". */
  title: string;
  /** Pre-formatted metric value, e.g. "BDT 10,546,000". */
  value: string;
  /** Optional supporting text shown below the value. */
  hint?: string;
  icon?: LucideIcon;
  accent?: StatCardAccent;
  className?: string;
}

/** Summary card for presenting a single dashboard metric. */
export function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  accent = "indigo",
  className,
}: StatCardProps) {
  return (
    <article
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="min-w-0 pt-1 text-sm font-medium text-slate-500">
          {title}
        </h3>
        {Icon ? (
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
              statCardAccents[accent],
            )}
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl">
        {value}
      </p>

      {hint ? (
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{hint}</p>
      ) : null}
    </article>
  );
}
