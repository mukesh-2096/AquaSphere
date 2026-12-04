"use client";

import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn, formatNumberIN } from "@/lib/utils";

export function GrowthChart() {
  const { selectedPond, isTelugu, openQuickAction } = useFarmerPortal();

  return (
    <section className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              className={cn(
                "font-heading text-lg font-extrabold text-[#0B2545]",
                isTelugu && "font-telugu"
              )}
            >
              {isTelugu ? "రొయ్యల పెరుగుదల ధోరణి" : "Shrimp Growth Trend"}
            </h2>
            <p className="text-xs text-slate-500">
              Average body weight in grams · {selectedPond.pondName}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuickAction("growth")}
            className="rounded-full bg-[#ECFEFF] px-3 py-1.5 text-xs font-bold text-[#0891B2] hover:bg-[#0891B2] hover:text-white cursor-pointer"
          >
            + Sample
          </button>
        </div>

        <div className="mt-5 h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={selectedPond.growthTrend} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0891B2" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#0891B2" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 24]}
                ticks={[0, 6, 12, 18, 24]}
                tickFormatter={(v) => `${v} g`}
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(val) => [`${val} g`, "Avg. Weight"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="weightG"
                stroke="#0891B2"
                strokeWidth={2.5}
                fill="url(#growthGrad)"
                dot={{ r: 4, fill: "#0F766E", stroke: "#FFFFFF", strokeWidth: 1.5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="grid grid-cols-3 gap-3 text-center sm:text-left">
          <div>
            <p className="text-[11px] font-medium text-slate-500">Average weight</p>
            <p className="font-heading text-base font-extrabold text-[#0B2545] tabular-nums">
              {selectedPond.avgWeightG} g
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">Est. count/kg</p>
            <p className="font-heading text-base font-extrabold text-[#0891B2] tabular-nums">
              {selectedPond.estCountPerKg}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">Est. biomass</p>
            <p className="font-heading text-base font-extrabold text-[#0F766E] tabular-nums">
              {formatNumberIN(selectedPond.estBiomassKg)} kg
            </p>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-slate-400">
          Use actual growth sampling records to generate this chart. Do not generate artificial
          growth trends for real crops.
        </p>
      </div>
    </section>
  );
}
