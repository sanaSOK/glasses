export interface CrossStoreTransfer {
  id: string;
  frameId: string;
  frameName: string;
  fromStore: 'A' | 'B';
  toStore: 'A' | 'B';
  quantity: number;
  requestedBy: string;
  timestamp: string;
  status: 'Completed' | 'In Transit' | 'Pending' | string;
}
