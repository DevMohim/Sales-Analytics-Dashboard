import type { SalesData } from "@/types/sales";

/**
 * Mock/demo sales data for 2022.
 *
 * These figures are generated for demonstration purposes only. They are
 * inspired by common retail/e-commerce sales patterns (seasonal peaks and
 * gradual growth) and were NOT downloaded from Kaggle or any other source.
 * All monetary values are in Bangladeshi Taka (BDT).
 */
export const sales2022: readonly SalesData[] = [
  { month: "January", sales: 742000, orders: 706 },
  { month: "February", sales: 689500, orders: 655 },
  { month: "March", sales: 815000, orders: 770 },
  { month: "April", sales: 908000, orders: 842 },
  { month: "May", sales: 964000, orders: 889 },
  { month: "June", sales: 836000, orders: 792 },
  { month: "July", sales: 778000, orders: 744 },
  { month: "August", sales: 754500, orders: 721 },
  { month: "September", sales: 862000, orders: 812 },
  { month: "October", sales: 935000, orders: 874 },
  { month: "November", sales: 1068000, orders: 986 },
  { month: "December", sales: 1194000, orders: 1087 },
];
