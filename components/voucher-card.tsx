"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Voucher } from "@/lib/types";
import { Clock, Copy, Check, Tag, Trophy, AlertCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface VoucherCardProps {
  voucher: Voucher;
  calculatedPrice?: {
    discount: number;
    finalPrice: number;
    isEligible: boolean;
  };
  isBestDeal?: boolean;
  orderAmount?: number;
  compact?: boolean;
}

export function VoucherCard({
  voucher,
  calculatedPrice,
  isBestDeal,
  orderAmount = 0,
  compact = false,
}: VoucherCardProps) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    await navigator.clipboard.writeText(voucher.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const daysUntilExpiry = Math.ceil(
    (new Date(voucher.expirationDate).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const isExpiringSoon = daysUntilExpiry <= 7;
  const isExpired = daysUntilExpiry < 0;

  const platformColor =
    voucher.platform === "grab" ? "bg-grab" : "bg-foodpanda";

  return (
    <Card
      className={cn(
        "relative overflow-hidden transition-all hover:shadow-md",
        isBestDeal && "ring-2 ring-primary shadow-lg",
        !calculatedPrice?.isEligible && orderAmount > 0 && "opacity-50"
      )}
    >
      {isBestDeal && (
        <div className="absolute right-0 top-0 z-10">
          <div className="flex items-center gap-1 rounded-bl-lg bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground">
            <Trophy className="h-3 w-3" />
            Best
          </div>
        </div>
      )}

      {/* Color accent bar */}
      <div className={cn("h-1", platformColor)} />

      <CardContent className={cn("p-4", compact && "p-3")}>
        <div className="space-y-3">
          {/* Title and Category */}
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
              <Badge variant="outline" className="text-xs px-2 py-0">
                {voucher.category}
              </Badge>
              {isExpiringSoon && !isExpired && (
                <Badge
                  variant="outline"
                  className="border-amber-500/50 bg-amber-500/10 text-amber-600 text-xs px-1.5 py-0"
                >
                  <AlertCircle className="mr-0.5 h-2.5 w-2.5" />
                  Soon
                </Badge>
              )}
            </div>
            <h3
              className={cn(
                "font-semibold text-card-foreground leading-tight",
                compact ? "text-sm" : "text-base"
              )}
            >
              {voucher.title}
            </h3>
          </div>

          {/* Discount */}
          <div className="rounded-lg bg-muted/50 p-2">
            <div className="flex items-center gap-1 text-muted-foreground mb-0.5">
              <Tag className="h-3 w-3" />
              <span className="text-xs">Discount</span>
            </div>
            <p className={cn("font-semibold text-primary", compact ? "text-sm" : "text-base")}>
              {voucher.discountType === "percentage"
                ? `${voucher.discountValue}%`
                : `₱${voucher.discountValue}`}
            </p>
          </div>

          {/* Min Order and Expiry */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Min. ₱{voucher.minOrderValue}</span>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span
                className={cn(
                  isExpired
                    ? "text-destructive"
                    : isExpiringSoon
                      ? "text-amber-600"
                      : ""
                )}
              >
                {isExpired
                  ? "Expired"
                  : daysUntilExpiry === 0
                    ? "Today"
                    : daysUntilExpiry === 1
                      ? "1 day"
                      : `${daysUntilExpiry}d`}
              </span>
            </div>
          </div>

          {/* Calculated Price */}
          {calculatedPrice && orderAmount > 0 && (
            <div className="border-t border-border pt-3">
              {calculatedPrice.isEligible ? (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Final Price</p>
                    <p className={cn("font-bold text-card-foreground", compact ? "text-lg" : "text-xl")}>
                      ₱{calculatedPrice.finalPrice.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">You Save</p>
                    <p className="font-semibold text-primary">
                      -₱{calculatedPrice.discount.toFixed(2)}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg bg-amber-500/10 p-2 text-center">
                  <p className="text-xs text-amber-600">
                    Need ₱{(voucher.minOrderValue - orderAmount).toFixed(2)} more
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Copy Code Button */}
          <Button
            variant="outline"
            size="sm"
            className="w-full text-xs"
            onClick={copyCode}
            disabled={isExpired}
          >
            {copied ? (
              <>
                <Check className="mr-1.5 h-3 w-3" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="mr-1.5 h-3 w-3" />
                {voucher.code}
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
