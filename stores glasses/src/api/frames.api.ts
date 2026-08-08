import { apiRequest } from './client';
import type { FrameItem } from '../types/frame';

export interface FrameQueryFilters {
  store?: 'A' | 'B' | 'ALL';
  material?: string;
  search?: string;
}

export const framesApi = {
  getAll(filters: FrameQueryFilters = {}): Promise<FrameItem[]> {
    return apiRequest<FrameItem[]>('/frames', { params: filters as any });
  },

  getById(id: string): Promise<FrameItem> {
    return apiRequest<FrameItem>(`/frames/${id}`);
  },

  create(payload: Omit<FrameItem, 'id' | 'rating' | 'salesCount'>): Promise<FrameItem> {
    return apiRequest<FrameItem>('/frames', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  updateStock(id: string, stock: number): Promise<FrameItem> {
    return apiRequest<FrameItem>(`/frames/${id}/stock`, {
      method: 'PATCH',
      body: JSON.stringify({ stock }),
    });
  },

  delete(id: string): Promise<{ success: boolean }> {
    return apiRequest<{ success: boolean }>(`/frames/${id}`, {
      method: 'DELETE',
    });
  },
};
