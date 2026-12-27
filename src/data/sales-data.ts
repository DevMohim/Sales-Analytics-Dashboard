import type { SalesData, SalesYear } from "@/types/sales";
import { sales2022 } from "./sales-2022";
import { sales2023 } from "./sales-2023";
import { sales2024 } from "./sales-2024";

/**
 * Centralized data-access module for sales data.
 *
 * Components and hooks should read data through these functions instead of
 * importing year files directly. To integrate an external API later, replace
 * the implementation here without touching the UI.
 */

/** Years that have a dataset available, in display order. */
export const SALES_YEARS: readonly SalesYear[] = [2022, 2023, 2024];

const SALES_BY_YEAR: Record<SalesYear, readonly SalesData[]> = {
  2022: sales2022,
  2023: sales2023,
  2024: sales2024,
};

/** Type guard for validating a numeric value as a supported sales year. */
export function isSalesYear(value: number): value is SalesYear {
  return value === 2022 || value === 2023 || value === 2024;
}

/**
 * Returns the monthly mock/demo sales records for the given year.
 * Returns an empty array for an unsupported year.
 */
export function getSalesByYear(year: SalesYear): readonly SalesData[] {
  return SALES_BY_YEAR[year] ?? [];
}

/** Returns a copy of the available years as plain numbers. */
export function getAvailableYears(): SalesYear[] {
  return [...SALES_YEARS];
}
