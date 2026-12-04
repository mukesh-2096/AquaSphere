"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn, formatINR, formatNumberIN } from "@/lib/utils";

export function BuyerOffers() {
  const { offers, selectedOfferId, setSelectedOfferId, isTelugu } = useFarmerPortal();

  return (
    <section className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2
              className={cn(
                "font-heading text-lg font-extrabold text-[#0B2545]",
                isTelugu && "font-telugu"
              )}
            >
              {isTelugu ? "కొనుగోలుదారు ఆఫర్లు" : "Buyer Offers"}
            </h2>
            <p className="text-xs text-slate-500">{offers.length} sample offers · Select to compare profit</p>
          </div>
          <Link
            href="/farmer/offers"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0891B2] hover:underline"
          >
            <span>Compare</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {offers.map((offer) => {
            const selected = offer.id === selectedOfferId;
            return (
              <button
                key={offer.id}
                type="button"
                onClick={() => setSelectedOfferId(offer.id)}
                className={cn(
                  "w-full rounded-2xl border p-4 text-left transition cursor-pointer",
                  selected
                    ? "border-[#0F766E] bg-[#ECFEFF]/60 ring-2 ring-[#0F766E]/15"
                    : "border-slate-200/80 bg-[#F8FAFC] hover:border-[#0891B2]/40"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-sm font-extrabold text-[#0B2545]">
                      {offer.buyerName}
                    </span>
                    {offer.badge && (
                      <span className="rounded-full bg-[#16A34A] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        {offer.badge}
                      </span>
                    )}
                  </div>
                  {selected && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0F766E] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <div>
                    <span className="block text-[11px] text-slate-500">Offered price</span>
                    <span className="font-heading font-bold text-[#0B2545] tabular-nums">
                      ₹{offer.offeredPricePerKg}/kg
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-500">Est. net value</span>
                    <span className="font-heading font-extrabold text-[#0F766E] tabular-nums">
                      {formatINR(offer.estimatedNetValue)}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-500">Quantity</span>
                    <span className="font-semibold text-[#0B2545] tabular-nums">
                      {formatNumberIN(offer.quantityKg)} kg
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-500">Payment terms</span>
                    <span className="font-semibold text-[#0B2545]">{offer.paymentTerms}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-[11px] text-slate-400">
        Compare deductions, transport, payment terms and buyer reliability before accepting an
        offer.
      </p>
    </section>
  );
}
