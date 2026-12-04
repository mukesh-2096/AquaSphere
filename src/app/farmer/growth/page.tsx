"use client";

import React from "react";
import { GrowthChart } from "@/components/farmer/dashboard/GrowthChart";
import { ActivePonds } from "@/components/farmer/dashboard/ActivePonds";

export default function FarmerGrowthPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Growth Sampling
        </h1>
        <p className="text-sm text-slate-600">
          Track average body weight (ABW), count per kg, and estimated biomass from actual
          samples.
        </p>
      </div>
      <ActivePonds />
      <GrowthChart />
    </div>
  );
}
