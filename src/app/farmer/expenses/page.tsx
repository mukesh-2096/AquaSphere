"use client";

import React from "react";
import { ExpenseChart } from "@/components/farmer/dashboard/ExpenseChart";
import { ProfitOverview } from "@/components/farmer/dashboard/ProfitOverview";

export default function FarmerExpensesPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Crop Expenses
        </h1>
        <p className="text-sm text-slate-600">
          Record feed, seed, electricity, labour, and water management costs per crop cycle.
        </p>
      </div>
      <ExpenseChart />
      <ProfitOverview />
    </div>
  );
}
