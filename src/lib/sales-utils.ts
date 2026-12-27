import type { SalesData, SalesSummary } from "@/types/sales";

/** Currency formatter for Bangladeshi Taka (BDT), rounded to whole Taka. */
const bdtFormatter = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  maximumFractionDigits: 0,
});

/** Compact BDT formatter for chart axes, e.g. `BDT 742K`. */
const compactBdtFormatter = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  notation: "compact",
  maximumFractionDigits: 1,
});

/** Formats a numeric amount as BDT currency, e.g. `BDT 742,000`. */
export function formatBDT(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return bdtFormatter.format(safeAmount);
}

/** Formats a numeric amount as compact BDT currency, e.g. `BDT 742K`. */
export function formatCompactBDT(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return compactBdtFormatter.format(safeAmount);
}

const countFormatter = new Intl.NumberFormat("en-US");

/** Formats a plain count with thousands separators, e.g. `9,878`. */
export function formatNumber(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0;
  return countFormatter.format(safeValue);
}

/**
 * Calculates summary statistics for a list of monthly sales records.
 * Returns zeroed values for an empty dataset. Never mutates the input.
 */
export function calculateSalesSummary(data: readonly SalesData[]): SalesSummary {
  const monthCount = data.length;

  if (monthCount === 0) {
    return {
      totalRevenue: 0,
      totalOrders: 0,
      averageMonthlyRevenue: 0,
      monthCount: 0,
    };
  }

  let totalRevenue = 0;
  let totalOrders = 0;

  for (const record of data) {
    totalRevenue += record.sales;
    totalOrders += record.orders;
  }

  return {
    totalRevenue,
    totalOrders,
    averageMonthlyRevenue: totalRevenue / monthCount,
    monthCount,
  };
}

/**
 * Returns the records whose sales are at least `minimumSales`.
 * A null, non-finite, or non-positive threshold returns all records.
 */
export function filterByMinimumSales(
  data: readonly SalesData[],
  minimumSales: number | null,
): SalesData[] {
  if (
    minimumSales === null ||
    !Number.isFinite(minimumSales) ||
    minimumSales <= 0
  ) {
    return [...data];
  }

  return data.filter((record) => record.sales >= minimumSales);
}

export interface ThresholdValidation {
  /** Parsed threshold amount, or null when the input is empty (no filter). */
  value: number | null;
  /** Human-readable error message, or null when the input is valid. */
  error: string | null;
}

/**
 * Validates raw text from the sales threshold input.
 * An empty input is valid and means "no threshold".
 */
export function validateThresholdInput(raw: string): ThresholdValidation {
  const trimmed = raw.trim();

  if (trimmed === "") {
    return { value: null, error: null };
  }

  const parsed = Number(trimmed);

  if (!Number.isFinite(parsed)) {
    return { value: null, error: "Enter a valid number." };
  }

  if (parsed < 0) {
    return { value: null, error: "Threshold cannot be negative." };
  }

  return { value: parsed, error: null };
}
