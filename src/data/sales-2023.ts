import type { SalesData } from "@/types/sales";

/**
 * Mock/demo sales data for 2023.
 *
 * These figures are generated for demonstration purposes only. They are
 * inspired by common retail/e-commerce sales patterns (seasonal peaks and
 * gradual growth) and were NOT downloaded from Kaggle or any other source.
 * Values are in US Dollars (USD), converted from illustrative mock BDT
 * amounts at a fixed demo rate of 1 USD = 120 BDT and rounded to whole dollars.
 */
export const sales2023: readonly SalesData[] = [
  { month: "January", sales: 7042, orders: 778 },
  { month: "February", sales: 6683, orders: 742 },
  { month: "March", sales: 7883, orders: 868 },
  { month: "April", sales: 8767, orders: 952 },
  { month: "May", sales: 9317, orders: 1006 },
  { month: "June", sales: 8125, orders: 894 },
  { month: "July", sales: 7600, orders: 846 },
  { month: "August", sales: 7408, orders: 823 },
  { month: "September", sales: 8242, orders: 908 },
  { month: "October", sales: 8967, orders: 978 },
  { month: "November", sales: 10208, orders: 1108 },
  { month: "December", sales: 11483, orders: 1232 },
];
