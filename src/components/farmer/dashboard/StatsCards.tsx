"use client";

import React from "react";
import { Calendar, Coins, Scale, Sprout, TrendingUp, Waves } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { formatINR, formatNumberIN } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function StatsCards() {
  const { selectedPond, selectedOffer, farms, isTelugu } = useFarmerPortal();

  const costPerKg =
    selectedPond.estBiomassKg > 0
      ? selectedPond.totalExpenses / selectedPond.estBiomassKg
      : 0;
  const grossHarvest =
    selectedPond.estBiomassKg * selectedOffer.offeredPricePerKg;
  const netRealization = grossHarvest - selectedOffer.sellerPaidCharges;
  const projectedProfit = netRealization - selectedPond.totalExpenses;

  const cards = [
    {
      label: isTelugu ? "క్రియాశీల చెరువులు" : "Active ponds",
      value: "04",
      sub: `${farms.length} farms registered`,
      icon: Sprout,
      tint: "bg-[#ECFEFF] text-[#0891B2]",
    },
    {
      label: isTelugu ? "సాగు రోజులు (DOC)" : "Days of culture",
      value: `${selectedPond.doc} Days`,
      sub: `${selectedPond.pondName} · Selected crop`,
      icon: Calendar,
      tint: "bg-teal-50 text-[#0F766E]",
    },
    {
      label: isTelugu ? "మొత్తం పంట ఖర్చులు" : "Total crop expenses",
      value: formatINR(selectedPond.totalExpenses),
      sub: "Recorded expenditure",
      icon: Coins,
      tint: "bg-amber-50 text-amber-600",
    },
    {
      label: isTelugu ? "అంచనా బయోమాస్" : "Estimated biomass",
      value: `${formatNumberIN(selectedPond.estBiomassKg)} kg`,
      sub: "Based on sampling",
      icon: Waves,
      tint: "bg-indigo-50 text-indigo-600",
    },
    {
      label: isTelugu ? "ఉత్పత్తి ఖర్చు" : "Production cost",
      value: `₹${costPerKg.toFixed(2)}/kg`,
      sub: "Estimated cost per kg",
      icon: Scale,
      tint: "bg-slate-100 text-[#0B2545]",
    },
    {
      label: isTelugu ? "అంచనా నికర లాభం" : "Projected net profit",
      value: formatINR(projectedProfit),
      sub: `Based on ${selectedOffer.buyerName}`,
      icon: TrendingUp,
      tint:
        projectedProfit >= 0
          ? "bg-emerald-50 text-[#16A34A]"
          : "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <section className="space-y-2">
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-[#0891B2]/35"
            >
              <div className="flex items-center justify-between gap-2">
                <p
                  className={cn(
                    "text-xs font-semibold text-slate-500",
                    isTelugu && "font-telugu"
                  )}
                >
                  {card.label}
                </p>
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                    card.tint
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2.5 font-heading text-xl font-extrabold text-[#0B2545] tabular-nums">
                {card.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-400">{card.sub}</p>
            </div>
          );
        })}
      </div>
      <p className="text-[11px] text-slate-400">
        All financial and farm values shown are fictional demo data.
      </p>
    </section>
  );
}
