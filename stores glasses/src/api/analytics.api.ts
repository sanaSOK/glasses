import { apiRequest } from './client';

export const analyticsApi = {
  getRealMetrics() {
    return apiRequest<any>('/analytics/real-metrics');
  },

  getRevenueVelocity() {
    return apiRequest<any[]>('/analytics/revenue-velocity');
  },

  getFrameShapes() {
    return apiRequest<any[]>('/analytics/frame-shapes');
  },

  getLensDemand() {
    return apiRequest<any[]>('/analytics/lens-demand');
  },
};
