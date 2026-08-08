export type SystemStore = 'A' | 'B' | 'ALL';

export interface StoreMetrics {
  totalRevenue: number;
  revenueTrendPercent: number;
  framesSold: number;
  salesTrendPercent: number;
  activeOrders: number;
  lowStockItemsCount: number;
  avgOrderValue: number;
  customerSatisfaction: number;
}
