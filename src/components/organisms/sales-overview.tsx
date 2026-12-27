"use client";

import { ChartTypeSelector } from "@/components/molecules/chart-type-selector";
import { SalesFilter } from "@/components/molecules/sales-filter";
import { YearSelector } from "@/components/molecules/year-selector";
import { SalesChart } from "@/components/organisms/sales-chart";
import { StatisticsSection } from "@/components/organisms/statistics-section";
import { useSalesData } from "@/hooks/use-sales-data";
import { cn } from "@/lib/utils";
import { formatBDT } from "@/lib/sales-utils";

export interface SalesOverviewProps {
  className?: string;
}

/**
 * Interactive dashboard section. Owns the local dashboard state via
 * `useSalesData` and passes derived data and callbacks to presentational
 * components; everything outside this subtree stays server-rendered.
 */
export function SalesOverview({ className }: SalesOverviewProps) {
  const {
    years,
    selectedYear,
    setSelectedYear,
    chartType,
    setChartType,
    thresholdInput,
    setThresholdInput,
    thresholdValue,
    thresholdError,
    yearData,
    filteredData,
    summary,
    resetFilter,
  } = useSalesData();

  const chartDescription =
    thresholdValue !== null && thresholdValue > 0
      ? `Monthly revenue for ${selectedYear} with sales of at least ${formatBDT(thresholdValue)}.`
      : `Monthly sales revenue for ${selectedYear} in Bangladeshi Taka (BDT).`;

  return (
    <div className={cn("space-y-6", className)}>
      <StatisticsSection
        summary={summary}
        year={selectedYear}
        totalMonths={yearData.length}
      />

      <section
        aria-label="Dashboard controls"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="grid gap-5 xl:grid-cols-[auto_minmax(0,1fr)] xl:items-start xl:gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start sm:gap-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Year
              </p>
              <YearSelector
                years={years}
                value={selectedYear}
                onChange={setSelectedYear}
                className="mt-1.5"
              />
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Chart type
              </p>
              <ChartTypeSelector
                value={chartType}
                onChange={setChartType}
                className="mt-1.5"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
            <SalesFilter
              value={thresholdInput}
              error={thresholdError}
              matchedCount={filteredData.length}
              totalCount={yearData.length}
              onChange={setThresholdInput}
              onReset={resetFilter}
            />
          </div>
        </div>
      </section>

      <SalesChart
        data={filteredData}
        chartType={chartType}
        description={chartDescription}
      />
    </div>
  );
}
