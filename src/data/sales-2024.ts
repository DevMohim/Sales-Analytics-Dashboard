import type { SalesData } from "@/types/sales";

/**
 * Mock/demo sales data for 2024.
 *
 * These figures are generated for demonstration purposes only. They are
 * inspired by common retail/e-commerce sales patterns (seasonal peaks and
 * gradual growth) and were NOT downloaded from Kaggle or any other source.
 * Values are in US Dollars (USD), converted from illustrative mock BDT
 * amounts at a fixed demo rate of 1 USD = 120 BDT and rounded to whole dollars.
 */
export const sales2024: readonly SalesData[] = [
  { month: "January", sales: 8183, orders: 872 },
  { month: "February", sales: 7792, orders: 834 },
  { month: "March", sales: 9117, orders: 966 },
  { month: "April", sales: 10150, orders: 1068 },
  { month: "May", sales: 10792, orders: 1126 },
  { month: "June", sales: 9467, orders: 1004 },
  { month: "July", sales: 8817, orders: 946 },
  { month: "August", sales: 8533, orders: 918 },
  { month: "September", sales: 9600, orders: 1024 },
  { month: "October", sales: 10383, orders: 1098 },
  { month: "November", sales: 11900, orders: 1242 },
  { month: "December", sales: 13300, orders: 1378 },
];
