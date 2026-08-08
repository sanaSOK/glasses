export type OrderStage = 
  | 'Order Received'
  | 'Prescription Verified'
  | 'Lens Edging'
  | 'Anti-Reflective Coating'
  | 'Quality Assurance'
  | 'Ready for Pickup'
  | 'Delivered';

export interface PrescriptionDetails {
  sphOD: number;
  cylOD: number;
  axisOD: number;
  sphOS: number;
  cylOS: number;
  axisOS: number;
  pd: number;
  addNear?: number;
}

export interface PrescriptionOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  store: 'A' | 'B';
  frameId: string;
  frameName: string;
  prescription: PrescriptionDetails;
  lensType: 'Single Vision' | 'Progressive HD' | 'Bifocal' | 'Photochromic Transitions' | 'Blue-Blocker Cyber' | string;
  coating: 'Anti-Scratch Standard' | 'Diamond AR Coating' | 'Hydrophobic Super Clean' | 'Polarized Sun' | string;
  stage: OrderStage;
  totalPrice: number;
  createdAt: string;
  estimatedDelivery: string;
  optometristName: string;
  notes?: string;
}
