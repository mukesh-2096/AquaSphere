"use client";

import React from "react";
import { GrowthChart } from "@/components/farmer/dashboard/GrowthChart";
import { ExpenseChart } from "@/components/farmer/dashboard/ExpenseChart";
import { ProfitOverview } from "@/components/farmer/dashboard/ProfitOverview";

export default function FarmerAnalyticsPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Crop Analytics
        </h1>
        <p className="text-sm text-slate-600">
          Growth sampling trends, crop expenditure breakdown, and projected profitability.
        </p>
      </div>
      <ProfitOverview />
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <GrowthChart />
        </div>
        <div className="xl:col-span-6">
          <ExpenseChart />
        </div>
      </div>
    </div>
  );
}
