import { apiRequest } from './client';
import type { StoreMetrics } from '../types/store';

export const storesApi = {
  getMetrics(scope: 'A' | 'B' | 'ALL' = 'ALL'): Promise<StoreMetrics & { systemA: any; systemB: any }> {
    return apiRequest<StoreMetrics & { systemA: any; systemB: any }>('/stores/metrics', { params: { scope } });
  },
};
