import type { Metadata } from "next";
import { DashboardHeader } from "@/components/molecules/dashboard-header";
import { SalesOverview } from "@/components/organisms/sales-overview";
import { DashboardLayout } from "@/components/templates/dashboard-layout";

export const metadata: Metadata = {
  title: "Dashboard | Sales Analytics",
  description:
    "Explore yearly sales revenue, orders, and monthly trends for 2022–2024 using interactive charts.",
};

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <DashboardHeader
          title="Sales Dashboard"
          description="Explore yearly revenue, orders, and monthly sales trends for 2022, 2023, and 2024. All figures are mock demo data in Bangladeshi Taka (BDT)."
        />
        <SalesOverview />
      </div>
    </DashboardLayout>
  );
}
