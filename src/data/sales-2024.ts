import type { SalesData } from "@/types/sales";

/**
 * Mock/demo sales data for 2024.
 *
 * These figures are generated for demonstration purposes only. They are
 * inspired by common retail/e-commerce sales patterns (seasonal peaks and
 * gradual growth) and were NOT downloaded from Kaggle or any other source.
 * All monetary values are in Bangladeshi Taka (BDT).
 */
export const sales2024: readonly SalesData[] = [
  { month: "January", sales: 982000, orders: 872 },
  { month: "February", sales: 935000, orders: 834 },
  { month: "March", sales: 1094000, orders: 966 },
  { month: "April", sales: 1218000, orders: 1068 },
  { month: "May", sales: 1295000, orders: 1126 },
  { month: "June", sales: 1136000, orders: 1004 },
  { month: "July", sales: 1058000, orders: 946 },
  { month: "August", sales: 1024000, orders: 918 },
  { month: "September", sales: 1152000, orders: 1024 },
  { month: "October", sales: 1246000, orders: 1098 },
  { month: "November", sales: 1428000, orders: 1242 },
  { month: "December", sales: 1596000, orders: 1378 },
];
