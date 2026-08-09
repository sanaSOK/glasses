export interface LensItem {
  id: string;
  name: string;
  type: 'Progressive HD' | 'Single Vision' | 'Blue-Blocker Cyber' | 'Photochromic Transitions' | 'Bifocal' | string;
  index: string;
  store: 'A' | 'B';
  stock: number;
  minStockAlert: number;
  price: number;
  coating: string;
  imageUrl?: string;
}
