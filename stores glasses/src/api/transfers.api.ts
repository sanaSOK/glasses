import { apiRequest } from './client';
import type { CrossStoreTransfer } from '../types/transfer';

export interface CreateTransferPayload {
  frameId: string;
  fromStore: 'A' | 'B';
  toStore: 'A' | 'B';
  quantity: number;
  requestedBy: string;
}

export const transfersApi = {
  getAll(): Promise<CrossStoreTransfer[]> {
    return apiRequest<CrossStoreTransfer[]>('/transfers');
  },

  create(payload: CreateTransferPayload): Promise<CrossStoreTransfer> {
    return apiRequest<CrossStoreTransfer>('/transfers', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
