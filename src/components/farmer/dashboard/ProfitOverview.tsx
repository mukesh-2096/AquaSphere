"use client";

import React from "react";
import { TrendingUp } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn, formatINR } from "@/lib/utils";

export function ProfitOverview() {
  const { selectedPond, selectedOffer, isTelugu } = useFarmerPortal();

  const grossValue = selectedPond.estBiomassKg * selectedOffer.offeredPricePerKg;
  const charges = selectedOffer.sellerPaidCharges;
  const netRealization = grossValue - charges;
  const expenses = selectedPond.totalExpenses;
  const projectedProfit = netRealization - expenses;

  const totalBase = Math.max(netRealization, expenses, 1);
  const expensePct = Math.min(100, Math.max(0, (expenses / totalBase) * 100));
  const profitPct = projectedProfit > 0 ? Math.max(0, 100 - expensePct) : 0;

  return (
    <section className="rounded-2xl border border-[#0891B2]/25 bg-gradient-to-br from-white via-white to-[#ECFEFF]/55 p-5 shadow-xs sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#0F766E] uppercase">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>{isTelugu ? "పంట ఆర్థిక అవలోకనం" : "Crop Financial Overview"}</span>
          </span>
          <p className="mt-1 text-xs text-slate-500">
            Projected results based on{" "}
            <strong className="text-[#0B2545]">{selectedOffer.buyerName}</strong> (₹
            {selectedOffer.offeredPricePerKg}/kg · {selectedPond.pondName})
          </p>
        </div>

        <div className="sm:text-right">
          <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
            Estimated net profit
          </p>
          <p
            className={cn(
              "font-heading text-3xl font-extrabold tabular-nums sm:text-4xl",
              projectedProfit >= 0 ? "text-[#16A34A]" : "text-rose-600"
            )}
          >
            {formatINR(projectedProfit)}
          </p>
        </div>
      </div>

      {/* Expense vs Profit Ratio Bar */}
      <div className="mt-5">
        <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-[#0B2545] transition-all duration-300"
            style={{ width: `${expensePct}%` }}
          />
          <div
            className="h-full bg-[#16A34A] transition-all duration-300"
            style={{ width: `${profitPct}%` }}
          />
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 text-[#0B2545]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0B2545]" />
            Crop expenses · {expensePct.toFixed(2)}%
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#16A34A]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
            Profit · {profitPct.toFixed(2)}%
          </span>
        </div>
      </div>

      {/* Itemized Waterfall */}
      <dl className="mt-6 grid gap-3 border-t border-slate-200/80 pt-5 sm:grid-cols-5">
        <div className="rounded-xl bg-[#F8FAFC] p-3">
          <dt className="text-[11px] font-medium text-slate-500">Gross harvest value</dt>
          <dd className="mt-1 font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
            {formatINR(grossValue)}
          </dd>
        </div>
        <div className="rounded-xl bg-[#F8FAFC] p-3">
          <dt className="text-[11px] font-medium text-slate-500">Seller-paid charges</dt>
          <dd className="mt-1 font-heading text-sm font-extrabold text-rose-600 tabular-nums">
            − {formatINR(charges)}
          </dd>
        </div>
        <div className="rounded-xl bg-[#ECFEFF]/70 p-3">
          <dt className="text-[11px] font-medium text-[#0891B2]">Net sale realization</dt>
          <dd className="mt-1 font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
            {formatINR(netRealization)}
          </dd>
        </div>
        <div className="rounded-xl bg-[#F8FAFC] p-3">
          <dt className="text-[11px] font-medium text-slate-500">Total crop expenses</dt>
          <dd className="mt-1 font-heading text-sm font-extrabold text-rose-600 tabular-nums">
            − {formatINR(expenses)}
          </dd>
        </div>
        <div className="rounded-xl bg-emerald-50 p-3">
          <dt className="text-[11px] font-bold text-[#16A34A]">Projected profit</dt>
          <dd className="mt-1 font-heading text-base font-extrabold text-[#16A34A] tabular-nums">
            {formatINR(projectedProfit)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
