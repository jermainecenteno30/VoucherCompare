export type Platform = "grab" | "foodpanda";

export interface Voucher {
  id: string;
  platform: Platform;
  code: string;
  title: string;
  description: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  expirationDate: string;
  category: string;
  isActive: boolean;
}

export interface PriceComparison {
  voucher: Voucher;
  originalPrice: number;
  discount: number;
  finalPrice: number;
}
