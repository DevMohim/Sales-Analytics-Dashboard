import { CalendarRange, ChartColumn } from "lucide-react";
import { Badge } from "@/components/atoms/badge";

/** Top application bar shown above the dashboard content. */
export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 lg:hidden">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <ChartColumn className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-slate-900">
            Sales Analytics
          </span>
        </div>

        <p className="hidden items-center gap-2 text-sm text-slate-500 lg:flex">
          <CalendarRange className="h-4 w-4" aria-hidden="true" />
          Reporting period: 2022 – 2024
        </p>

        <Badge variant="primary">Mock data</Badge>
      </div>
    </header>
  );
}
