import type { SalesData, SalesSummary } from "@/types/sales";

/** Currency formatter for US Dollars (USD), rounded to whole dollars. */
const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Compact USD formatter for chart axes, e.g. `$6.2K`. */
const compactUsdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

/** Formats a numeric amount as USD currency, e.g. `$6,183`. */
export function formatUSD(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return usdFormatter.format(safeAmount);
}

/** Formats a numeric amount as compact USD currency, e.g. `$6.2K`. */
export function formatCompactUSD(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return compactUsdFormatter.format(safeAmount);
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
