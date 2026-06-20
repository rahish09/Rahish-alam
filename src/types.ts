export interface Material {
  id: string;
  name: string;
  gsm: number;
  pricePerMeter: number;
  moq: number;
  composition: string;
  description: string;
  tag?: string;
  colorHex: string;
  image: string;
}

export interface CustomizationState {
  isPrintingSelected: boolean;
  isEmbroiderySelected: boolean;
  printCostPerMeter: number;
  embroideryCostPerMeter: number;
  customPrintName: string;
  customPrintUrl: string;
  embroideryType: 'border' | 'all-over' | 'logo';
  embroideryColor: string;
  embroideryStitchCount: 'Standard' | 'High-Density';
}

export interface LogisticsHub {
  id: string;
  name: string;
  state: string;
  coordinates: string;
  approach: string;
  isHeavyAccessible: boolean;
  freightCost: number;
}

export interface CalculationBreakdown {
  basePrice: number;
  customizationUnitCost: number;
  fabricTotal: number;
  discountRate: number;
  discountAmount: number;
  subtotal: number;
  gstAmount: number;
  shippingCharge: number;
  totalInvoice: number;
}
