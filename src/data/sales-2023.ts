import type { SalesData } from "@/types/sales";

/**
 * Mock/demo sales data for 2023.
 *
 * These figures are generated for demonstration purposes only. They are
 * inspired by common retail/e-commerce sales patterns (seasonal peaks and
 * gradual growth) and were NOT downloaded from Kaggle or any other source.
 * All monetary values are in Bangladeshi Taka (BDT).
 */
export const sales2023: readonly SalesData[] = [
  { month: "January", sales: 845000, orders: 778 },
  { month: "February", sales: 802000, orders: 742 },
  { month: "March", sales: 946000, orders: 868 },
  { month: "April", sales: 1052000, orders: 952 },
  { month: "May", sales: 1118000, orders: 1006 },
  { month: "June", sales: 975000, orders: 894 },
  { month: "July", sales: 912000, orders: 846 },
  { month: "August", sales: 889000, orders: 823 },
  { month: "September", sales: 989000, orders: 908 },
  { month: "October", sales: 1076000, orders: 978 },
  { month: "November", sales: 1225000, orders: 1108 },
  { month: "December", sales: 1378000, orders: 1232 },
];
