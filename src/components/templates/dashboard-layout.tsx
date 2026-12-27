import type { ReactNode } from "react";
import { DashboardHeader } from "@/components/organisms/dashboard-header";
import { DashboardSidebar } from "@/components/organisms/dashboard-sidebar";

export interface DashboardLayoutProps {
  children: ReactNode;
}

/** Page-level shell: sidebar, top bar, and main content area. */
export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <DashboardSidebar />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <DashboardHeader />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
