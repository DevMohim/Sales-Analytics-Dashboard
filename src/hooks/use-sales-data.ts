"use client";

import { useCallback, useMemo, useState } from "react";
import { getAvailableYears, getSalesByYear } from "@/data/sales-data";
import {
  calculateSalesSummary,
  filterByMinimumSales,
  validateThresholdInput,
} from "@/lib/sales-utils";
import type {
  ChartType,
  SalesData,
  SalesSummary,
  SalesYear,
} from "@/types/sales";

const AVAILABLE_YEARS: readonly SalesYear[] = getAvailableYears();
const DEFAULT_YEAR: SalesYear = 2024;
const DEFAULT_CHART_TYPE: ChartType = "bar";

export interface UseSalesDataResult {
  /** Years that have a dataset, in display order. */
  years: readonly SalesYear[];
  selectedYear: SalesYear;
  setSelectedYear: (year: SalesYear) => void;
  chartType: ChartType;
  setChartType: (chartType: ChartType) => void;
  /** Raw text entered in the threshold input. */
  thresholdInput: string;
  setThresholdInput: (value: string) => void;
  /** Parsed threshold in BDT, or null when no valid threshold is active. */
  thresholdValue: number | null;
  /** Validation message for the threshold input, or null when valid. */
  thresholdError: string | null;
  /** All monthly records for the selected year. */
  yearData: readonly SalesData[];
  /** Monthly records after applying the threshold filter. */
  filteredData: SalesData[];
  /** Dynamically calculated statistics for the displayed records. */
  summary: SalesSummary;
  /** Clears the threshold input. */
  resetFilter: () => void;
}

/**
 * Owns the dashboard's local state (year, chart type, threshold input) and
 * derives filtered records and summary statistics with memoisation.
 */
export function useSalesData(
  initialYear: SalesYear = DEFAULT_YEAR,
  initialChartType: ChartType = DEFAULT_CHART_TYPE,
): UseSalesDataResult {
  const [selectedYear, setSelectedYear] = useState<SalesYear>(initialYear);
  const [chartType, setChartType] = useState<ChartType>(initialChartType);
  const [thresholdInput, setThresholdInput] = useState("");

  const yearData = useMemo(() => getSalesByYear(selectedYear), [selectedYear]);

  const thresholdValidation = useMemo(
    () => validateThresholdInput(thresholdInput),
    [thresholdInput],
  );

  const filteredData = useMemo(
    () => filterByMinimumSales(yearData, thresholdValidation.value),
    [yearData, thresholdValidation.value],
  );

  const summary = useMemo(
    () => calculateSalesSummary(filteredData),
    [filteredData],
  );

  const resetFilter = useCallback(() => setThresholdInput(""), []);

  return {
    years: AVAILABLE_YEARS,
    selectedYear,
    setSelectedYear,
    chartType,
    setChartType,
    thresholdInput,
    setThresholdInput,
    thresholdValue: thresholdValidation.value,
    thresholdError: thresholdValidation.error,
    yearData,
    filteredData,
    summary,
    resetFilter,
  };
}
