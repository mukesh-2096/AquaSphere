"use client";

import React from "react";
import { ProfitOverview } from "@/components/farmer/dashboard/ProfitOverview";
import { StatsCards } from "@/components/farmer/dashboard/StatsCards";

export default function FarmerReportsPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">Crop Reports</h1>
        <p className="text-sm text-slate-600">
          Consolidated production cost, biomass, and net realization summary for your crop
          cycle.
        </p>
      </div>
      <StatsCards />
      <ProfitOverview />
    </div>
  );
}
