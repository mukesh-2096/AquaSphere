"use client";

import React from "react";
import { ProfitOverview } from "@/components/farmer/dashboard/ProfitOverview";
import { BuyerOffers } from "@/components/farmer/dashboard/BuyerOffers";

export default function FarmerHarvestPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Harvest Planning
        </h1>
        <p className="text-sm text-slate-600">
          Compare projected profitability across competing buyer offers before scheduling harvest.
        </p>
      </div>
      <ProfitOverview />
      <BuyerOffers />
    </div>
  );
}
