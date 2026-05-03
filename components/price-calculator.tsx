"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";

interface PriceCalculatorProps {
  orderAmount: number;
  onOrderAmountChange: (amount: number) => void;
}

export function PriceCalculator({
  orderAmount,
  onOrderAmountChange,
}: PriceCalculatorProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Calculator className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-card-foreground">
            Price Calculator
          </h3>
          <p className="text-sm text-muted-foreground">
            Enter your order amount to compare final prices
          </p>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="orderAmount" className="text-sm text-muted-foreground">
          Order Amount (₱)
        </Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            ₱
          </span>
          <Input
            id="orderAmount"
            type="number"
            min="0"
            step="0.01"
            value={orderAmount || ""}
            onChange={(e) => onOrderAmountChange(parseFloat(e.target.value) || 0)}
            className="pl-7 text-lg font-medium"
            placeholder="0.00"
          />
        </div>
      </div>
      {orderAmount > 0 && (
        <p className="mt-3 text-sm text-muted-foreground">
          Comparing prices for a ₱{orderAmount.toFixed(2)} order
        </p>
      )}
    </div>
  );
}
