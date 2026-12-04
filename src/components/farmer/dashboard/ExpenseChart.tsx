"use client";

import React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn, formatINR } from "@/lib/utils";

export function ExpenseChart() {
  const { selectedPond, isTelugu, openQuickAction } = useFarmerPortal();

  return (
    <section className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2
            className={cn(
              "font-heading text-lg font-extrabold text-[#0B2545]",
              isTelugu && "font-telugu"
            )}
          >
            {isTelugu ? "పంట ఖర్చుల వివరణ" : "Crop Expense Breakdown"}
          </h2>
          <p className="text-xs text-slate-500">
            {selectedPond.pondName} · Total recorded expenses
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-heading text-lg font-extrabold text-[#0B2545] tabular-nums">
            {formatINR(selectedPond.totalExpenses)}
          </span>
          <button
            type="button"
            onClick={() => openQuickAction("expense")}
            className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 hover:bg-amber-500 hover:text-white cursor-pointer"
          >
            + Add
          </button>
        </div>
      </div>

      <div className="mt-4 grid items-center gap-6 sm:grid-cols-12">
        {/* Donut Chart */}
        <div className="relative h-52 sm:col-span-5">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={selectedPond.expensesBreakdown}
                dataKey="amount"
                nameKey="name"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={2}
              >
                {selectedPond.expensesBreakdown.map((slice) => (
                  <Cell key={slice.name} fill={slice.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => formatINR(Number(val))}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-semibold text-slate-400 uppercase">Total</span>
            <span className="font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
              {formatINR(selectedPond.totalExpenses)}
            </span>
          </div>
        </div>

        {/* Itemized Legend */}
        <div className="space-y-2.5 sm:col-span-7">
          {selectedPond.expensesBreakdown.map((slice) => {
            const pct =
              selectedPond.totalExpenses > 0
                ? ((slice.amount / selectedPond.totalExpenses) * 100).toFixed(0)
                : "0";
            return (
              <div key={slice.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: slice.color }}
                  />
                  <span className={isTelugu ? "font-telugu" : ""}>
                    {isTelugu ? slice.teName : slice.name}
                  </span>
                </span>
                <span className="flex items-center gap-2.5">
                  <span className="text-[11px] text-slate-400 tabular-nums">{pct}%</span>
                  <span className="font-heading font-bold text-[#0B2545] tabular-nums">
                    {formatINR(slice.amount)}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
