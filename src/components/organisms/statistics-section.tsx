import {
  CircleDollarSign,
  ShoppingCart,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { StatCard, type StatCardAccent } from "@/components/molecules/stat-card";
import { cn } from "@/lib/utils";
import { formatNumber, formatUSD } from "@/lib/sales-utils";
import type { SalesSummary, SalesYear } from "@/types/sales";

export interface StatisticsSectionProps {
  summary: SalesSummary;
  year: SalesYear;
  /** Number of months in the selected year's full dataset. */
  totalMonths: number;
  className?: string;
}

interface StatisticsCard {
  title: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  accent: StatCardAccent;
  className?: string;
}

/** Grid of dynamically calculated revenue, order, and average cards. */
export function StatisticsSection({
  summary,
  year,
  totalMonths,
  className,
}: StatisticsSectionProps) {
  const cards: StatisticsCard[] = [
    {
      title: "Total Revenue",
      value: formatUSD(summary.totalRevenue),
      hint: `${year} · ${summary.monthCount} of ${totalMonths} months included`,
      icon: CircleDollarSign,
      accent: "indigo",
    },
    {
      title: "Total Orders",
      value: formatNumber(summary.totalOrders),
      hint: "Orders across displayed months",
      icon: ShoppingCart,
      accent: "emerald",
    },
    {
      title: "Average Monthly Revenue",
      value: formatUSD(summary.averageMonthlyRevenue),
      hint: "Average revenue per displayed month",
      icon: TrendingUp,
      accent: "slate",
      className: "sm:col-span-2 lg:col-span-1",
    },
  ];

  return (
    <section
      aria-label="Sales statistics"
      className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}
    >
      {cards.map(({ title, ...card }) => (
        <StatCard key={title} title={title} {...card} />
      ))}
    </section>
  );
}
