"use client";

import React, { useState } from "react";
import { Info } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SIZE_WISE_PRICES } from "@/services/buyerDemoData";
import { cn } from "@/lib/utils";

export function PriceTrendAndSizes() {
  const [selectedCount, setSelectedCount] = useState<number>(50);

  const activeQuote =
    SIZE_WISE_PRICES.find((q) => q.countPerKg === selectedCount) ??
    SIZE_WISE_PRICES[2];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left: Shrimp Market Price Trend */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
              Shrimp Market Price Trend
            </h3>
            <span
              title="Indicative regional farm-gate trend across coastal AP"
              className="text-slate-400"
            >
              <Info className="h-4 w-4" />
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#0891B2] px-2.5 py-1 text-xs font-extrabold text-white tabular-nums">
              ₹{activeQuote.latestPrice}/kg
            </span>
            <select
              value={selectedCount}
              onChange={(e) => setSelectedCount(Number(e.target.value))}
              aria-label="Select shrimp count per kg"
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0B2545] outline-none focus:border-[#0891B2] cursor-pointer"
            >
              {SIZE_WISE_PRICES.map((q) => (
                <option key={q.countPerKg} value={q.countPerKg}>
                  Size: {q.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={activeQuote.trend}
              margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="buyerPriceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0891B2" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#0891B2" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={["dataMin - 20", "dataMax + 20"]}
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${v}`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
                formatter={(val) => [`₹${val}/kg`, activeQuote.label]}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke="#0891B2"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#buyerPriceGrad)"
                dot={{ r: 3.5, fill: "#0891B2", strokeWidth: 2, stroke: "#FFFFFF" }}
                activeDot={{ r: 5.5, fill: "#0B2545" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right: Size-wise Price (Today) */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
            Size-wise Price (Today)
          </h3>
          <span className="text-[11px] font-semibold text-slate-400">
            Click size to plot
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {SIZE_WISE_PRICES.map((row) => {
            const isSelected = row.countPerKg === selectedCount;
            return (
              <button
                key={row.countPerKg}
                type="button"
                onClick={() => setSelectedCount(row.countPerKg)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition cursor-pointer",
                  isSelected
                    ? "bg-[#ECFEFF] font-bold text-[#0B2545]"
                    : "hover:bg-[#F8FAFC]"
                )}
              >
                <div>
                  <span className="font-bold text-[#0B2545]">{row.label}</span>{" "}
                  <span className="text-slate-500">({row.approxWeight})</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-[#0B2545] tabular-nums">
                    {row.priceRange}
                  </span>
                  <span className="min-w-[46px] text-right font-bold text-[#16A34A] tabular-nums">
                    ▲ {row.changePct}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
