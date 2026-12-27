import { cn } from "@/lib/utils";

export interface DashboardHeaderProps {
  title: string;
  description?: string;
  className?: string;
}

/** Page-level dashboard heading with an optional supporting description. */
export function DashboardHeader({
  title,
  description,
  className,
}: DashboardHeaderProps) {
  return (
    <header className={cn("space-y-1", className)}>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h1>
      {description ? (
        <p className="max-w-2xl text-sm text-slate-500 sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  );
}
