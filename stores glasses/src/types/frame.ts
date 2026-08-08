export type FrameMaterial = 'Titanium' | 'Acetate' | 'Premium Wood' | 'Alloy' | 'Flex-Beta' | 'Stainless';
export type FrameRim = 'Full Rim' | 'Semi-Rimless' | 'Rimless' | 'Bold Square';
export type FrameStyle = 'Aviator' | 'Wayfarer' | 'Round Optics' | 'Cat-Eye' | 'Geometric' | 'Executive Rectangle';

export interface FrameItem {
  id: string;
  name: string;
  code: string;
  store: 'A' | 'B';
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
