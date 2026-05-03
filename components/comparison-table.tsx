"use client";

import { Badge } from "@/components/ui/badge";
import { Voucher } from "@/lib/types";
import { calculateFinalPrice } from "@/lib/vouchers";
import { Trophy, ArrowDown, ArrowUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComparisonTableProps {
  vouchers: Voucher[];
  orderAmount: number;
  bestDealId: string | null;
}

export function ComparisonTable({
  vouchers,
  orderAmount,
  bestDealId,
}: ComparisonTableProps) {
  if (orderAmount === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-muted-foreground">
          Enter an order amount above to see the comparison table
        </p>
      </div>
    );
  }

  const voucherData = vouchers
    .map((voucher) => ({
      voucher,
      ...calculateFinalPrice(voucher, orderAmount),
    }))
    .sort((a, b) => {
      // Sort eligible vouchers first, then by final price
      if (a.isEligible && !b.isEligible) return -1;
      if (!a.isEligible && b.isEligible) return 1;
      return a.finalPrice - b.finalPrice;
    });

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Rank
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Voucher
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Platform
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Discount
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Delivery
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Final Price
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Savings
              </th>
            </tr>
          </thead>
          <tbody>
            {voucherData.map((item, index) => {
              const isBest = item.voucher.id === bestDealId;
              const savings = item.isEligible
                ? orderAmount + item.deliveryFee - item.finalPrice
                : 0;

              return (
                <tr
                  key={item.voucher.id}
                  className={cn(
                    "border-b border-border transition-colors last:border-0",
                    isBest && "bg-primary/5",
                    !item.isEligible && "opacity-50"
                  )}
                >
                  <td className="px-4 py-4">
                    {item.isEligible ? (
                      <div className="flex items-center gap-2">
                        {isBest ? (
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                            <Trophy className="h-3.5 w-3.5 text-primary-foreground" />
                          </div>
                        ) : (
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
                            {index + 1}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Minus className="h-4 w-4 text-muted-foreground" />
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div>
                      <p className="font-medium text-card-foreground">
                        {item.voucher.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.voucher.code}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <Badge
                      className={cn(
                        item.voucher.platform === "grab"
                          ? "bg-grab text-white"
                          : "bg-foodpanda text-white"
                      )}
                    >
                      {item.voucher.platform === "grab" ? "Grab" : "Foodpanda"}
                    </Badge>
                  </td>
                  <td className="px-4 py-4 text-right">
                    {item.isEligible ? (
                      <span className="font-medium text-primary">
                        -${item.discount.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <span
                      className={cn(
                        "font-medium",
                        item.deliveryFee === 0
                          ? "text-primary"
                          : "text-card-foreground"
                      )}
                    >
                      {item.deliveryFee === 0
                        ? "FREE"
                        : `$${item.deliveryFee.toFixed(2)}`}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    {item.isEligible ? (
                      <span
                        className={cn(
                          "text-lg font-bold",
                          isBest ? "text-primary" : "text-card-foreground"
                        )}
                      >
                        ${item.finalPrice.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">
                        Min ${item.voucher.minOrderValue}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-right">
                    {item.isEligible && savings > 0 ? (
                      <div className="flex items-center justify-end gap-1 text-primary">
                        <ArrowDown className="h-4 w-4" />
                        <span className="font-semibold">
                          ${savings.toFixed(2)}
                        </span>
                      </div>
                    ) : !item.isEligible ? (
                      <div className="flex items-center justify-end gap-1 text-muted-foreground">
                        <ArrowUp className="h-3 w-3" />
                        <span className="text-xs">
                          +$
                          {(item.voucher.minOrderValue - orderAmount).toFixed(2)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">$0.00</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
