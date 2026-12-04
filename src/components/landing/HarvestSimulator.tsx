"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { AnimatedNumber, FadeUp } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/ui/LanguageContext";
import {
  calculateHarvestSimulation,
  DEFAULT_SIMULATION_INPUT,
  HarvestSimulationInput,
} from "@/lib/calculations";
import { cn, formatINR, formatNumberIN } from "@/lib/utils";

const SCENARIOS: { label: string; values: HarvestSimulationInput }[] = [
  {
    label: "1.5T • 40 Count",
    values: DEFAULT_SIMULATION_INPUT,
  },
  {
    label: "2.5T • 40 Count",
    values: {
      quantityKg: 2500,
      sellingPricePerKg: 425,
      totalCropExpenses: 720000,
      sellerPaidCharges: 14000,
    },
  },
  {
    label: "4.0T • 30 Count",
    values: {
      quantityKg: 4000,
      sellingPricePerKg: 470,
      totalCropExpenses: 1120000,
      sellerPaidCharges: 22000,
    },
  },
];

export function HarvestSimulator() {
  const { copy, isTelugu } = useLanguage();
  const [input, setInput] = useState<HarvestSimulationInput>(DEFAULT_SIMULATION_INPUT);

  const result = useMemo(() => calculateHarvestSimulation(input), [input]);
  const aboveBreakEven = input.sellingPricePerKg - result.breakEvenSellingPricePerKg;

  const handleReset = () => {
    setInput(DEFAULT_SIMULATION_INPUT);
  };

  return (
    <section
      id="simulator"
      className="relative overflow-hidden bg-[#0B2545] py-20 text-white sm:py-28"
    >
      <Image
        src="/images/Aerial view of Vannamei shrimp aquaculture pond with aerators at sunrise.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-10"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B2545]/95 via-[#0B2545]/90 to-[#081C36]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span
              className={cn(
                "text-xs font-bold tracking-[0.18em] text-[#5EEAD4] uppercase",
                isTelugu && "font-telugu"
              )}
            >
              {copy.simulator.eyebrow}
            </span>
            <h2
              className={cn(
                "mt-2 font-heading text-[30px] leading-[1.12] font-extrabold tracking-tight sm:text-[44px]",
                isTelugu && "font-telugu"
              )}
            >
              {copy.simulator.heading}
            </h2>
            <p
              className={cn(
                "mt-2 text-sm leading-relaxed text-slate-300 sm:text-base",
                isTelugu && "font-telugu"
              )}
            >
              {copy.simulator.subheading}
            </p>
          </div>

          {/* Quick Scenario Presets */}
          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((preset) => {
              const active =
                input.quantityKg === preset.values.quantityKg &&
                input.sellingPricePerKg === preset.values.sellingPricePerKg;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setInput(preset.values)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs font-bold transition cursor-pointer",
                    active
                      ? "border-[#2DD4BF] bg-[#2DD4BF] text-[#0B2545]"
                      : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Open 12-Column Interactive Workspace */}
        <FadeUp delay={0.1}>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Sliders + Direct Numeric Inputs */}
            <div className="space-y-6 lg:col-span-6">
              {/* Estimated harvest quantity */}
              <div>
                <div className="flex items-center justify-between gap-3 text-sm font-semibold">
                  <label htmlFor="sim-qty" className="text-slate-200">
                    Estimated harvest quantity
                  </label>
                  <div className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1">
                    <input
                      aria-label="Estimated harvest quantity numeric input"
                      type="number"
                      min={100}
                      max={10000}
                      step={50}
                      value={input.quantityKg}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          quantityKg: Math.max(100, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-20 bg-transparent text-right font-heading text-sm font-extrabold text-[#67E8F9] tabular-nums focus:outline-none"
                    />
                    <span className="text-xs text-slate-300">kg</span>
                  </div>
                </div>
                <input
                  id="sim-qty"
                  type="range"
                  min={500}
                  max={5000}
                  step={50}
                  value={Math.min(5000, Math.max(500, input.quantityKg))}
                  onChange={(e) =>
                    setInput((prev) => ({ ...prev, quantityKg: Number(e.target.value) }))
                  }
                  className="mt-2.5 w-full accent-[#2DD4BF] cursor-pointer"
                />
              </div>

              {/* Expected selling price */}
              <div>
                <div className="flex items-center justify-between gap-3 text-sm font-semibold">
                  <label htmlFor="sim-price" className="text-slate-200">
                    Expected selling price
                  </label>
                  <div className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1">
                    <span className="text-xs text-slate-300">₹</span>
                    <input
                      aria-label="Expected selling price numeric input"
                      type="number"
                      min={100}
                      max={1000}
                      step={5}
                      value={input.sellingPricePerKg}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          sellingPricePerKg: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-16 bg-transparent text-right font-heading text-sm font-extrabold text-[#67E8F9] tabular-nums focus:outline-none"
                    />
                    <span className="text-xs text-slate-300">/kg</span>
                  </div>
                </div>
                <input
                  id="sim-price"
                  type="range"
                  min={220}
                  max={600}
                  step={5}
                  value={Math.min(600, Math.max(220, input.sellingPricePerKg))}
                  onChange={(e) =>
                    setInput((prev) => ({ ...prev, sellingPricePerKg: Number(e.target.value) }))
                  }
                  className="mt-2.5 w-full accent-[#2DD4BF] cursor-pointer"
                />
              </div>

              {/* Total crop expenses */}
              <div>
                <div className="flex items-center justify-between gap-3 text-sm font-semibold">
                  <label htmlFor="sim-expenses" className="text-slate-200">
                    Total crop expenses (₹)
                  </label>
                  <span className="font-heading text-base font-extrabold text-white tabular-nums">
                    {formatINR(input.totalCropExpenses)}
                  </span>
                </div>
                <input
                  id="sim-expenses"
                  type="range"
                  min={150000}
                  max={1400000}
                  step={5000}
                  value={input.totalCropExpenses}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      totalCropExpenses: Number(e.target.value),
                    }))
                  }
                  className="mt-2.5 w-full accent-[#0891B2] cursor-pointer"
                />
              </div>

              {/* Seller-paid charges */}
              <div>
                <div className="flex items-center justify-between gap-3 text-sm font-semibold">
                  <label htmlFor="sim-charges" className="text-slate-200">
                    Seller-paid charges (₹)
                  </label>
                  <span className="font-heading text-base font-extrabold text-white tabular-nums">
                    {formatINR(input.sellerPaidCharges)}
                  </span>
                </div>
                <input
                  id="sim-charges"
                  type="range"
                  min={0}
                  max={60000}
                  step={500}
                  value={input.sellerPaidCharges}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      sellerPaidCharges: Number(e.target.value),
                    }))
                  }
                  className="mt-2.5 w-full accent-[#0891B2] cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-bold text-white transition hover:bg-white/20 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset simulation</span>
                </button>
                <p
                  className={cn(
                    "text-xs text-slate-400",
                    isTelugu && "font-telugu"
                  )}
                >
                  {copy.simulator.disclaimer}
                </p>
              </div>
            </div>

            {/* Right: Crisp Luminous Output Readout */}
            <div className="rounded-[24px] bg-white p-7 text-[#0B2545] shadow-2xl sm:p-9 lg:col-span-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Estimated net profit
                  </p>
                  <p
                    className={cn(
                      "mt-1 font-heading text-4xl font-extrabold tabular-nums sm:text-5xl",
                      result.estimatedNetProfit >= 0 ? "text-[#0F766E]" : "text-rose-600"
                    )}
                  >
                    <AnimatedNumber
                      value={result.estimatedNetProfit}
                      formatter={(n) => formatINR(n)}
                    />
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "rounded-full px-3.5 py-1 text-xs font-bold tabular-nums",
                      result.profitMarginPct >= 0
                        ? "bg-[#ECFEFF] text-[#0F766E]"
                        : "bg-rose-100 text-rose-700"
                    )}
                  >
                    Profit margin: {result.profitMarginPct.toFixed(1)}%
                  </span>
                  <span
                    className={cn(
                      "text-[11px] font-semibold tabular-nums",
                      aboveBreakEven >= 0 ? "text-[#0891B2]" : "text-rose-600"
                    )}
                  >
                    {aboveBreakEven >= 0
                      ? `+₹${formatNumberIN(aboveBreakEven, 2)}/kg above break-even`
                      : `₹${formatNumberIN(Math.abs(aboveBreakEven), 2)}/kg below break-even`}
                  </span>
                </div>
              </div>

              {/* Stacked Expenses vs Profit Bar */}
              <div className="mt-6">
                <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-[#0B2545] transition-all duration-300"
                    style={{ width: `${result.expenseSharePct}%` }}
                  />
                  <div
                    className="h-full bg-[#0F766E] transition-all duration-300"
                    style={{ width: `${result.profitSharePct}%` }}
                  />
                </div>
                <div className="mt-2.5 flex items-center gap-6 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0B2545]" />
                    Expenses
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
                    Profit
                  </span>
                </div>
              </div>

              {/* Clean Hairline Metrics Grid */}
              <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-200/80 pt-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">Gross revenue</p>
                  <p className="mt-1 font-heading text-xl font-extrabold text-[#0B2545] tabular-nums">
                    {formatINR(result.grossRevenue)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Total expenses & charges</p>
                  <p className="mt-1 font-heading text-xl font-extrabold text-[#0B2545] tabular-nums">
                    {formatINR(result.totalExpensesAndCharges)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Production cost/kg</p>
                  <p className="mt-1 font-heading text-xl font-extrabold text-[#0891B2] tabular-nums">
                    ₹{result.productionCostPerKg.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Break-even selling price/kg
                  </p>
                  <p className="mt-1 font-heading text-xl font-extrabold text-[#0B2545] tabular-nums">
                    ₹{result.breakEvenSellingPricePerKg.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
