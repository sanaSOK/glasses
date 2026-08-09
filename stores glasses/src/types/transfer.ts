export type TransferItemType = 'frame' | 'lens' | 'glasses';

export interface CrossStoreTransfer {
  id: string;
  itemType?: TransferItemType;
  itemName?: string;
  frameId?: string;
  frameName?: string;
  lensId?: string;
  lensName?: string;
  fromStore: 'A' | 'B';
  toStore: 'A' | 'B';
  quantity: number;
  requestedBy: string;
  timestamp: string;
  status: 'Completed' | 'In Transit' | 'Pending' | string;
}

