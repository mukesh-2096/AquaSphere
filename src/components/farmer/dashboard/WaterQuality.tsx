"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, CheckCircle2, HelpCircle } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import type { WaterParameter } from "@/models/farmer";
import { cn } from "@/lib/utils";

export function WaterQuality() {
  const { selectedPond, isTelugu, openQuickAction } = useFarmerPortal();
  const [selectedParamKey, setSelectedParamKey] = useState<WaterParameter["key"]>("do");

  const activeParam =
    selectedPond.waterReadings.find((w) => w.key === selectedParamKey) ??
    selectedPond.waterReadings[0];

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            className={cn(
              "font-heading text-lg font-extrabold text-[#0B2545]",
              isTelugu && "font-telugu"
            )}
          >
            {isTelugu ? "తాజా నీటి నాణ్యత రీడింగ్‌లు" : "Latest Water Readings"}
          </h2>
          <p className="text-xs text-slate-500">
            {selectedPond.pondName} · Select any parameter to inspect its recent trend
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openQuickAction("water")}
            className="rounded-full bg-[#ECFEFF] px-3 py-1.5 text-xs font-bold text-[#0891B2] hover:bg-[#0891B2] hover:text-white cursor-pointer"
          >
            + Log Water
          </button>
          <Link
            href="/farmer/water-quality"
            className="text-xs font-bold text-slate-500 hover:text-[#0891B2]"
          >
            History →
          </Link>
        </div>
      </div>

      {/* 6 Parameter Cards */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {selectedPond.waterReadings.map((param) => {
          const isSelected = param.key === activeParam.key;
          const isMissing = param.value === null;
          return (
            <button
              key={param.key}
              type="button"
              onClick={() => setSelectedParamKey(param.key)}
              className={cn(
                "rounded-xl border p-3 text-left transition cursor-pointer",
                isSelected
                  ? "border-[#0891B2] bg-[#ECFEFF]/60"
                  : "border-slate-200/80 bg-[#F8FAFC] hover:border-[#0891B2]/40"
              )}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={cn(
                    "text-xs font-semibold text-slate-600",
                    isTelugu && "font-telugu"
                  )}
                >
                  {isTelugu ? param.teLabel : param.label}
                </span>
                {param.status === "missing" ? (
                  <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
                ) : param.status === "watch" || param.status === "alert" ? (
                  <AlertTriangle className="h-3.5 w-3.5 text-[#F59E0B]" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                )}
              </div>

              <p className="mt-1.5 font-heading text-lg font-extrabold text-[#0B2545] tabular-nums">
                {isMissing ? (
                  <span className="text-sm font-semibold text-slate-400">— Missing</span>
                ) : (
                  <>
                    {param.value}{" "}
                    <span className="text-xs font-medium text-slate-500">{param.unit}</span>
                  </>
                )}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">{param.recordedAt}</p>
            </button>
          );
        })}
      </div>

      {/* Mini Trend Chart for Selected Parameter */}
      <div className="mt-5 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-bold text-[#0B2545]">
            {activeParam.label} Trend ({activeParam.unit})
          </span>
          <span className="font-medium text-[#0F766E]">
            Threshold: {activeParam.safeRange}
          </span>
        </div>

        <div className="h-28 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activeParam.trend}>
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis hide domain={["auto", "auto"]} />
              <Tooltip
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#0891B2"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: "#0891B2" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-slate-400">
        Illustrative readings. Water-quality alerts should use expert-reviewed, configurable
        thresholds. Missing readings are shown as missing, not zero.
      </p>
    </section>
  );
}
