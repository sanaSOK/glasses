import { apiRequest } from './client';
import type { PrescriptionOrder, OrderStage } from '../types/order';

export const ordersApi = {
  getAll(store?: 'A' | 'B' | 'ALL'): Promise<PrescriptionOrder[]> {
    return apiRequest<PrescriptionOrder[]>('/orders', { params: { store } });
  },

  getById(id: string): Promise<PrescriptionOrder> {
    return apiRequest<PrescriptionOrder>(`/orders/${id}`);
  },

  create(payload: Omit<PrescriptionOrder, 'id' | 'orderNumber' | 'createdAt' | 'stage'>): Promise<PrescriptionOrder> {
    return apiRequest<PrescriptionOrder>('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  updateStage(id: string, stage: OrderStage): Promise<PrescriptionOrder> {
    return apiRequest<PrescriptionOrder>(`/orders/${id}/stage`, {
      method: 'PATCH',
      body: JSON.stringify({ stage }),
    });
  },
};
