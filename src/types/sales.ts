/** Supported dashboard years. */
export type SalesYear = 2022 | 2023 | 2024;

/** Supported chart types in the sales visualization. */
export type ChartType = "bar" | "line" | "pie";

/**
 * A single monthly sales record.
 * All monetary values are in Bangladeshi Taka (BDT).
 */
export interface SalesData {
  month: string;
  sales: number;
  orders: number;
}

/** Aggregated metrics derived from a list of monthly sales records. */
export interface SalesSummary {
  totalRevenue: number;
  totalOrders: number;
  averageMonthlyRevenue: number;
  monthCount: number;
}
