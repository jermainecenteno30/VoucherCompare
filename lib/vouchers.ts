import { Voucher } from "./types";

export const vouchers: Voucher[] = [
  // Grab Vouchers
  {
    id: "grab-1",
    platform: "grab",
    code: "GRAB30OFF",
    title: "30% Off Your Order",
    description: "Get 30% off on your food order with a minimum spend of ₱300",
    discountType: "percentage",
    discountValue: 30,
    minOrderValue: 300,
    maxDiscount: 150,
    expirationDate: "2026-05-15",
    category: "Food",
    isActive: true,
  },
  {
    id: "grab-2",
    platform: "grab",
    code: "GRABFREE50",
    title: "₱50 Off First Order",
    description: "New users get ₱50 off their first order",
    discountType: "fixed",
    discountValue: 50,
    minOrderValue: 199,
    expirationDate: "2026-05-30",
    category: "New User",
    isActive: true,
  },
  {
    id: "grab-3",
    platform: "grab",
    code: "GRABWEEKEND",
    title: "Weekend Special 25% Off",
    description: "Enjoy 25% off on weekends with min ₱350 order",
    discountType: "percentage",
    discountValue: 25,
    minOrderValue: 350,
    maxDiscount: 120,
    expirationDate: "2026-06-01",
    category: "Weekend",
    isActive: true,
  },
  {
    id: "grab-4",
    platform: "grab",
    code: "GRAB100NOW",
    title: "₱100 Off Orders ₱500+",
    description: "Save ₱100 when you spend ₱500 or more",
    discountType: "fixed",
    discountValue: 100,
    minOrderValue: 500,
    expirationDate: "2026-05-10",
    category: "Food",
    isActive: true,
  },
  {
    id: "grab-5",
    platform: "grab",
    code: "GRABLUNCH",
    title: "Lunch Deal 20% Off",
    description: "20% off lunch orders between 11am-2pm",
    discountType: "percentage",
    discountValue: 20,
    minOrderValue: 250,
    maxDiscount: 80,
    expirationDate: "2026-05-25",
    category: "Lunch",
    isActive: true,
  },
  {
    id: "grab-6",
    platform: "grab",
    code: "GRABPAYDAY",
    title: "Payday Treat ₱75 Off",
    description: "Celebrate payday with ₱75 off orders ₱400+",
    discountType: "fixed",
    discountValue: 75,
    minOrderValue: 400,
    expirationDate: "2026-05-20",
    category: "Food",
    isActive: true,
  },
  // Foodpanda Vouchers
  {
    id: "fp-1",
    platform: "foodpanda",
    code: "PANDA40",
    title: "40% Off Your Order",
    description: "Get 40% off your order with minimum spend of ₱400",
    discountType: "percentage",
    discountValue: 40,
    minOrderValue: 400,
    maxDiscount: 200,
    expirationDate: "2026-05-20",
    category: "Food",
    isActive: true,
  },
  {
    id: "fp-2",
    platform: "foodpanda",
    code: "PANDANEW",
    title: "₱80 Off First Order",
    description: "New users enjoy ₱80 off their first order",
    discountType: "fixed",
    discountValue: 80,
    minOrderValue: 299,
    expirationDate: "2026-06-15",
    category: "New User",
    isActive: true,
  },
  {
    id: "fp-3",
    platform: "foodpanda",
    code: "PANDADEAL",
    title: "15% Off Any Order",
    description: "15% off on orders above ₱350",
    discountType: "percentage",
    discountValue: 15,
    minOrderValue: 350,
    maxDiscount: 100,
    expirationDate: "2026-05-18",
    category: "Food",
    isActive: true,
  },
  {
    id: "fp-4",
    platform: "foodpanda",
    code: "PANDA150OFF",
    title: "₱150 Off Orders ₱600+",
    description: "Spend ₱600 or more and save ₱150",
    discountType: "fixed",
    discountValue: 150,
    minOrderValue: 600,
    expirationDate: "2026-05-08",
    category: "Food",
    isActive: true,
  },
  {
    id: "fp-5",
    platform: "foodpanda",
    code: "PANDANIGHT",
    title: "Late Night 35% Off",
    description: "35% off orders after 9pm",
    discountType: "percentage",
    discountValue: 35,
    minOrderValue: 300,
    maxDiscount: 140,
    expirationDate: "2026-05-28",
    category: "Night",
    isActive: true,
  },
  {
    id: "fp-6",
    platform: "foodpanda",
    code: "PANDAFAST",
    title: "Flash Sale ₱60 Off",
    description: "Limited time ₱60 off any order above ₱200",
    discountType: "fixed",
    discountValue: 60,
    minOrderValue: 200,
    expirationDate: "2026-05-05",
    category: "Flash Sale",
    isActive: true,
  },
];

export function calculateFinalPrice(
  voucher: Voucher,
  orderAmount: number
): {
  originalPrice: number;
  discount: number;
  finalPrice: number;
  isEligible: boolean;
} {
  const isEligible = orderAmount >= voucher.minOrderValue;

  if (!isEligible) {
    return {
      originalPrice: orderAmount,
      discount: 0,
      finalPrice: orderAmount,
      isEligible: false,
    };
  }

  let discount = 0;
  if (voucher.discountType === "percentage") {
    discount = (orderAmount * voucher.discountValue) / 100;
    if (voucher.maxDiscount && discount > voucher.maxDiscount) {
      discount = voucher.maxDiscount;
    }
  } else {
    discount = voucher.discountValue;
  }

  const finalPrice = orderAmount - discount;

  return {
    originalPrice: orderAmount,
    discount,
    finalPrice: Math.max(0, finalPrice),
    isEligible: true,
  };
}

export function findBestDeal(
  voucherPrices: Array<{
    voucher: Voucher;
    finalPrice: number;
    isEligible: boolean;
  }>
): string | null {
  const eligible = voucherPrices.filter((v) => v.isEligible);
  if (eligible.length === 0) return null;

  const best = eligible.reduce((prev, curr) =>
    curr.finalPrice < prev.finalPrice ? curr : prev
  );

  return best.voucher.id;
}
