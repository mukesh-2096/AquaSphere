"use client";

import React from "react";
import { BuyerOffers } from "@/components/farmer/dashboard/BuyerOffers";
import { ProfitOverview } from "@/components/farmer/dashboard/ProfitOverview";

export default function FarmerOffersPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">Buyer Offers</h1>
        <p className="text-sm text-slate-600">
          Compare competing buyer offers by estimated net value, deductions, and payment terms.
        </p>
      </div>
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <BuyerOffers />
        </div>
        <div className="xl:col-span-7">
          <ProfitOverview />
        </div>
      </div>
    </div>
  );
}
