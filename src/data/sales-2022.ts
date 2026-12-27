import type { SalesData } from "@/types/sales";

/**
 * Mock/demo sales data for 2022.
 *
 * These figures are generated for demonstration purposes only. They are
 * inspired by common retail/e-commerce sales patterns (seasonal peaks and
 * gradual growth) and were NOT downloaded from Kaggle or any other source.
 * Values are in US Dollars (USD), converted from illustrative mock BDT
 * amounts at a fixed demo rate of 1 USD = 120 BDT and rounded to whole dollars.
 */
export const sales2022: readonly SalesData[] = [
  { month: "January", sales: 6183, orders: 706 },
  { month: "February", sales: 5746, orders: 655 },
  { month: "March", sales: 6792, orders: 770 },
  { month: "April", sales: 7567, orders: 842 },
  { month: "May", sales: 8033, orders: 889 },
  { month: "June", sales: 6967, orders: 792 },
  { month: "July", sales: 6483, orders: 744 },
  { month: "August", sales: 6288, orders: 721 },
  { month: "September", sales: 7183, orders: 812 },
  { month: "October", sales: 7792, orders: 874 },
  { month: "November", sales: 8900, orders: 986 },
  { month: "December", sales: 9950, orders: 1087 },
];
