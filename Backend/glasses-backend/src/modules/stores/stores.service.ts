import { Injectable } from '@nestjs/common';

@Injectable()
export class StoresService {
  getStoreMetrics(storeScope: 'A' | 'B' | 'ALL' = 'ALL') {
    const systemARevenue = 47100;
    const systemBRevenue = 33100;
    const totalRevenue = storeScope === 'A' ? systemARevenue : storeScope === 'B' ? systemBRevenue : systemARevenue + systemBRevenue;

    return {
      storeScope,
      totalRevenue,
      revenueTrendPercent: storeScope === 'A' ? 18.4 : storeScope === 'B' ? 24.8 : 21.2,
      framesSold: storeScope === 'A' ? 514 : storeScope === 'B' ? 790 : 1304,
      salesTrendPercent: storeScope === 'A' ? 12.5 : storeScope === 'B' ? 29.1 : 19.8,
      activeOrders: storeScope === 'A' ? 2 : storeScope === 'B' ? 2 : 4,
      lowStockItemsCount: storeScope === 'A' ? 1 : storeScope === 'B' ? 1 : 2,
      avgOrderValue: 486,
      customerSatisfaction: storeScope === 'A' ? 4.92 : storeScope === 'B' ? 4.78 : 4.85,
      systemA: {
        name: 'Glasses System A (Luxury Flagship)',
        revenue: systemARevenue,
        revenueSharePercent: 58.7,
        activeModels: 4,
        totalStock: 61,
      },
      systemB: {
        name: 'Glasses System B (Express & Smart)',
        revenue: systemBRevenue,
        revenueSharePercent: 41.3,
        activeModels: 4,
        totalStock: 108,
      },
    };
  }
}
