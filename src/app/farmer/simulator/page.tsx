"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  calculateHarvestSimulation,
  DEFAULT_SIMULATION_INPUT,
  HarvestSimulationInput,
} from "@/lib/calculations";
import { formatINR, formatNumberIN } from "@/lib/utils";

export default function FarmerSimulatorPage() {
  const [input, setInput] = useState<HarvestSimulationInput>(DEFAULT_SIMULATION_INPUT);
  const result = useMemo(() => calculateHarvestSimulation(input), [input]);

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Profit Simulator
          </h1>
          <p className="text-sm text-slate-600">
            Test harvest quantity, selling price, expenses, and seller-paid charges.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setInput(DEFAULT_SIMULATION_INPUT)}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0B2545] hover:border-[#0891B2] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset simulation</span>
        </button>
      </div>

      <div className="grid gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div>
            <div className="flex justify-between text-xs font-bold">
              <span>Estimated harvest quantity</span>
              <span className="text-[#0891B2]">{formatNumberIN(input.quantityKg)} kg</span>
            </div>
            <input
              type="range"
              min={500}
              max={5000}
              step={50}
              value={input.quantityKg}
              onChange={(e) =>
                setInput((p) => ({ ...p, quantityKg: Number(e.target.value) }))
              }
              className="mt-2 w-full accent-[#0891B2]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold">
              <span>Expected selling price</span>
              <span className="text-[#0891B2]">₹{input.sellingPricePerKg}/kg</span>
            </div>
            <input
              type="range"
              min={220}
              max={600}
              step={5}
              value={input.sellingPricePerKg}
              onChange={(e) =>
                setInput((p) => ({ ...p, sellingPricePerKg: Number(e.target.value) }))
              }
              className="mt-2 w-full accent-[#0891B2]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold">
              <span>Total crop expenses</span>
              <span>{formatINR(input.totalCropExpenses)}</span>
            </div>
            <input
              type="range"
              min={150000}
              max={1400000}
              step={5000}
              value={input.totalCropExpenses}
              onChange={(e) =>
                setInput((p) => ({ ...p, totalCropExpenses: Number(e.target.value) }))
              }
              className="mt-2 w-full accent-[#0B2545]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold">
              <span>Seller-paid charges</span>
              <span>{formatINR(input.sellerPaidCharges)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={60000}
              step={500}
              value={input.sellerPaidCharges}
              onChange={(e) =>
                setInput((p) => ({ ...p, sellerPaidCharges: Number(e.target.value) }))
              }
              className="mt-2 w-full accent-[#0B2545]"
            />
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8FAFC] p-5 lg:col-span-6">
          <p className="text-xs font-bold text-slate-500 uppercase">Estimated net profit</p>
          <p className="mt-1 font-heading text-4xl font-extrabold text-[#16A34A] tabular-nums">
            {formatINR(result.estimatedNetProfit)}
          </p>
          <p className="mt-1 text-xs font-semibold text-[#0F766E]">
            Profit margin: {result.profitMarginPct.toFixed(1)}%
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white p-3">
              <span className="text-slate-500">Gross revenue</span>
              <p className="mt-0.5 font-heading text-base font-bold text-[#0B2545]">
                {formatINR(result.grossRevenue)}
              </p>
            </div>
            <div className="rounded-xl bg-white p-3">
              <span className="text-slate-500">Expenses &amp; charges</span>
              <p className="mt-0.5 font-heading text-base font-bold text-[#0B2545]">
                {formatINR(result.totalExpensesAndCharges)}
              </p>
            </div>
            <div className="rounded-xl bg-white p-3">
              <span className="text-slate-500">Production cost/kg</span>
              <p className="mt-0.5 font-heading text-base font-bold text-[#0891B2]">
                ₹{result.productionCostPerKg.toFixed(2)}
              </p>
            </div>
            <div className="rounded-xl bg-white p-3">
              <span className="text-slate-500">Break-even price/kg</span>
              <p className="mt-0.5 font-heading text-base font-bold text-[#0B2545]">
                ₹{result.breakEvenSellingPricePerKg.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
