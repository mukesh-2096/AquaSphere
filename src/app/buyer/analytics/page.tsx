"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  COUNT_SHARE_STATS,
  MONTHLY_PROCUREMENT_STATS,
} from "@/services/buyerDemoData";

export default function BuyerAnalyticsPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Procurement Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Volume sourced, quantity-weighted landed cost trends, and count-wise procurement breakdown.
        </p>
      </div>

      {/* Analytics KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">Offer Acceptance Rate</p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-[#0891B2]">72%</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">Supplier Fulfillment Rate</p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-[#16A34A]">96%</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">Quantity Rejection Rate</p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-[#0B2545]">0.8%</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">Repeat Supplier Rate</p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-[#0F766E]">84%</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Monthly Procurement Volume */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-6">
          <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
            Monthly Procurement Volume (kg)
          </h2>
          <p className="text-xs text-slate-500">Purchased shrimp volume (demo data)</p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_PROCUREMENT_STATS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#64748B", fontSize: 11 }} />
                <YAxis tick={{ fill: "#64748B", fontSize: 11 }} />
                <Tooltip formatter={(v) => [`${v} kg`, "Volume"]} />
                <Bar dataKey="volumeKg" fill="#0891B2" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Average Landed Purchase Cost */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-6">
          <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
            Average Landed Purchase Cost (₹/kg)
          </h2>
          <p className="text-xs text-slate-500">Quantity-weighted monthly landed cost</p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_PROCUREMENT_STATS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#64748B", fontSize: 11 }} />
                <YAxis domain={[395, 435]} tick={{ fill: "#64748B", fontSize: 11 }} />
                <Tooltip formatter={(v) => [`₹${v}/kg`, "Landed Cost"]} />
                <Line
                  type="monotone"
                  dataKey="avgLandedCostPerKg"
                  stroke="#0F766E"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#0F766E" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Procurement by Shrimp Count */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
        <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
          Procurement by Shrimp Count
        </h2>
        <div className="mt-4 grid items-center gap-6 md:grid-cols-2">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={COUNT_SHARE_STATS}
                  dataKey="quantityKg"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {COUNT_SHARE_STATS.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`${v} kg`, "Purchased"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {COUNT_SHARE_STATS.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-4 py-2.5 text-xs"
              >
                <span className="flex items-center gap-2 font-bold text-[#0B2545]">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="font-extrabold tabular-nums">
                  {item.quantityKg.toLocaleString("en-IN")} kg
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
