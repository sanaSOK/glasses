// TypeScript Interfaces for Dual Glasses System (System A & System B)

export type SystemStore = 'A' | 'B' | 'ALL';

export type FrameMaterial = 'Titanium' | 'Acetate' | 'Premium Wood' | 'Alloy' | 'Flex-Beta' | 'Stainless';
export type FrameRim = 'Full Rim' | 'Semi-Rimless' | 'Rimless' | 'Bold Square';
export type FrameStyle = 'Aviator' | 'Wayfarer' | 'Round Optics' | 'Cat-Eye' | 'Geometric' | 'Executive Rectangle';

export type OrderStage = 
  | 'Order Received'
  | 'Prescription Verified'
  | 'Lens Edging'
  | 'Anti-Reflective Coating'
  | 'Quality Assurance'
  | 'Ready for Pickup'
  | 'Delivered';

export interface FrameItem {
  id: string;
  name: string;
  code: string;
  store: 'A' | 'B'; // System A (Luxury/Flagship) or System B (Express/Smart)
  price: number;
  cost: number;
  stock: number;
  minStockAlert: number;
  material: FrameMaterial;
  rim: FrameRim;
  style: FrameStyle;
  weightGrams: number;
  colors: string[];
  imageUrl: string;
  rating: number;
  salesCount: number;
  smartTechEnabled?: boolean;
  blueLightFilterDefault?: boolean;
}

export interface PrescriptionDetails {
  sphOD: number; // Right Eye Sphere
  cylOD: number; // Right Eye Cylinder
  axisOD: number; // Right Eye Axis
  sphOS: number; // Left Eye Sphere
  cylOS: number; // Left Eye Cylinder
  axisOS: number; // Left Eye Axis
  pd: number;    // Pupil Distance (mm)
  addNear?: number; // Progressive Reading Addition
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
  lensType: 'Single Vision' | 'Progressive HD' | 'Bifocal' | 'Photochromic Transitions' | 'Blue-Blocker Cyber';
  coating: 'Anti-Scratch Standard' | 'Diamond AR Coating' | 'Hydrophobic Super Clean' | 'Polarized Sun';
  stage: OrderStage;
  totalPrice: number;
  createdAt: string;
  estimatedDelivery: string;
  optometristName: string;
  notes?: string;
}

export interface StoreMetrics {
  totalRevenue: number;
  revenueTrendPercent: number;
  framesSold: number;
  salesTrendPercent: number;
  activeOrders: number;
  lowStockItemsCount: number;
  avgOrderValue: number;
  customerSatisfaction: number;
}

export interface CrossStoreTransfer {
  id: string;
  frameId: string;
  frameName: string;
  fromStore: 'A' | 'B';
  toStore: 'A' | 'B';
  quantity: number;
  requestedBy: string;
  timestamp: string;
  status: 'Completed' | 'In Transit' | 'Pending';
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'warning' | 'danger' | 'info';
  title: string;
  message: string;
}
