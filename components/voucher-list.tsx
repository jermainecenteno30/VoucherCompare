"use client";

import { useState, useMemo } from "react";
import { VoucherCard } from "./voucher-card";
import { PriceCalculator } from "./price-calculator";
import { vouchers, calculateFinalPrice, findBestDeal } from "@/lib/vouchers";
import { cn } from "@/lib/utils";

export function VoucherList() {
  const [orderAmount, setOrderAmount] = useState(400);

  const grabVouchers = useMemo(() => {
    return vouchers.filter((v) => v.platform === "grab" && v.isActive);
  }, []);

  const foodpandaVouchers = useMemo(() => {
    return vouchers.filter((v) => v.platform === "foodpanda" && v.isActive);
  }, []);

  const allVoucherPrices = useMemo(() => {
    return vouchers
      .filter((v) => v.isActive)
      .map((voucher) => ({
        voucher,
        ...calculateFinalPrice(voucher, orderAmount),
      }));
  }, [orderAmount]);

  const bestDealId = useMemo(() => {
    return findBestDeal(allVoucherPrices);
  }, [allVoucherPrices]);

  const grabPrices = useMemo(() => {
    return grabVouchers.map((voucher) => ({
      voucher,
      ...calculateFinalPrice(voucher, orderAmount),
    }));
  }, [grabVouchers, orderAmount]);

  const foodpandaPrices = useMemo(() => {
    return foodpandaVouchers.map((voucher) => ({
      voucher,
      ...calculateFinalPrice(voucher, orderAmount),
    }));
  }, [foodpandaVouchers, orderAmount]);

  const grabBestPrice = useMemo(() => {
    const eligible = grabPrices.filter((p) => p.isEligible);
    if (eligible.length === 0) return null;
    return Math.min(...eligible.map((p) => p.finalPrice));
  }, [grabPrices]);

  const foodpandaBestPrice = useMemo(() => {
    const eligible = foodpandaPrices.filter((p) => p.isEligible);
    if (eligible.length === 0) return null;
    return Math.min(...eligible.map((p) => p.finalPrice));
  }, [foodpandaPrices]);

  const winner = useMemo(() => {
    if (grabBestPrice === null && foodpandaBestPrice === null) return null;
    if (grabBestPrice === null) return "foodpanda";
    if (foodpandaBestPrice === null) return "grab";
    if (grabBestPrice < foodpandaBestPrice) return "grab";
    if (foodpandaBestPrice < grabBestPrice) return "foodpanda";
    return "tie";
  }, [grabBestPrice, foodpandaBestPrice]);

  return (
    <div className="space-y-10">
      {/* Calculator Section */}
      <section id="compare" className="scroll-mt-20">
        <PriceCalculator
          orderAmount={orderAmount}
          onOrderAmountChange={setOrderAmount}
        />
      </section>

      {/* Winner Summary */}
      {orderAmount > 0 && winner && (
        <div className="rounded-2xl border-2 border-primary/20 bg-card p-6 text-center shadow-lg">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Best Platform for ₱{orderAmount} Order
          </p>
          {winner === "tie" ? (
            <p className="mt-2 text-2xl font-bold text-foreground">
              It&apos;s a tie!
            </p>
          ) : (
            <div className="mt-2">
              <span
                className={cn(
                  "text-3xl font-bold",
                  winner === "grab" ? "text-grab" : "text-foodpanda"
                )}
              >
                {winner === "grab" ? "Grab" : "Foodpanda"}
              </span>
              <p className="mt-1 text-lg text-muted-foreground">
                saves you the most with a final price of{" "}
                <span className="font-semibold text-foreground">
                  ₱{winner === "grab" ? grabBestPrice?.toFixed(2) : foodpandaBestPrice?.toFixed(2)}
                </span>
              </p>
            </div>
          )}
        </div>
      )}

      {/* Side by Side Comparison */}
      <section id="vouchers" className="scroll-mt-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Grab Column */}
          <div
            className={cn(
              "rounded-2xl border-2 p-6 transition-all",
              winner === "grab"
                ? "border-grab bg-grab/5 shadow-lg shadow-grab/10"
                : "border-border bg-card"
            )}
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-grab text-xl font-bold text-white">
                  G
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Grab</h2>
                  <p className="text-sm text-muted-foreground">
                    {grabVouchers.length} vouchers available
                  </p>
                </div>
              </div>
              {grabBestPrice !== null && (
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Best Price
                  </p>
                  <p className="text-2xl font-bold text-grab">
                    ₱{grabBestPrice.toFixed(2)}
                  </p>
                </div>
              )}
            </div>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              {grabVouchers.map((voucher) => {
                const priceInfo = grabPrices.find(
                  (p) => p.voucher.id === voucher.id
                );
                return (
                  <VoucherCard
                    key={voucher.id}
                    voucher={voucher}
                    calculatedPrice={priceInfo}
                    isBestDeal={voucher.id === bestDealId}
                    orderAmount={orderAmount}
                    compact
                  />
                );
              })}
            </div>

            {grabVouchers.length === 0 && (
              <div className="rounded-xl border border-dashed border-border p-8 text-center">
                <p className="text-muted-foreground">No Grab vouchers available</p>
              </div>
            )}
          </div>

          {/* Foodpanda Column */}
          <div
            className={cn(
              "rounded-2xl border-2 p-6 transition-all",
              winner === "foodpanda"
                ? "border-foodpanda bg-foodpanda/5 shadow-lg shadow-foodpanda/10"
                : "border-border bg-card"
            )}
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foodpanda text-xl font-bold text-white">
                  F
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Foodpanda</h2>
                  <p className="text-sm text-muted-foreground">
                    {foodpandaVouchers.length} vouchers available
                  </p>
                </div>
              </div>
              {foodpandaBestPrice !== null && (
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Best Price
                  </p>
                  <p className="text-2xl font-bold text-foodpanda">
                    ₱{foodpandaBestPrice.toFixed(2)}
                  </p>
                </div>
              )}
            </div>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              {foodpandaVouchers.map((voucher) => {
                const priceInfo = foodpandaPrices.find(
                  (p) => p.voucher.id === voucher.id
                );
                return (
                  <VoucherCard
                    key={voucher.id}
                    voucher={voucher}
                    calculatedPrice={priceInfo}
                    isBestDeal={voucher.id === bestDealId}
                    orderAmount={orderAmount}
                    compact
                  />
                );
              })}
            </div>

            {foodpandaVouchers.length === 0 && (
              <div className="rounded-xl border border-dashed border-border p-8 text-center">
                <p className="text-muted-foreground">No Foodpanda vouchers available</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
