import Link from "next/link";
import { ChartColumn, LayoutDashboard } from "lucide-react";

/** Fixed navigation sidebar shown on large screens. */
export function DashboardSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <ChartColumn className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold leading-tight text-slate-900">
            Sales Analytics
          </p>
          <p className="text-xs text-slate-500">Dashboard</p>
        </div>
      </div>

      <nav aria-label="Primary" className="flex-1 px-3 py-5">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Menu
        </p>
        <Link
          href="/dashboard"
          aria-current="page"
          className="flex items-center gap-3 rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
          Dashboard
        </Link>
      </nav>

      <div className="m-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Demo dataset
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Monthly mock sales records for 2022, 2023, and 2024. Figures are for
          demonstration only.
        </p>
      </div>
    </aside>
  );
}
