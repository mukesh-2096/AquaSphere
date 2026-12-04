"use client";

import React from "react";
import {
  Activity,
  Droplets,
  Ruler,
  Store,
  Utensils,
  Wallet,
} from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import type { QuickActionType } from "@/models/farmer";
import { cn } from "@/lib/utils";

const ACTIONS: {
  id: QuickActionType;
  label: string;
  teLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  style: string;
}[] = [
  {
    id: "water",
    label: "Log Water",
    teLabel: "నీటి పరీక్ష",
    icon: Droplets,
    style: "bg-[#ECFEFF] text-[#0891B2] border-[#0891B2]/20 hover:bg-[#0891B2] hover:text-white",
  },
  {
    id: "feed",
    label: "Record Feed",
    teLabel: "మేత నమోదు",
    icon: Utensils,
    style: "bg-teal-50 text-[#0F766E] border-[#0F766E]/20 hover:bg-[#0F766E] hover:text-white",
  },
  {
    id: "expense",
    label: "Add Expense",
    teLabel: "ఖర్చు జోడించు",
    icon: Wallet,
    style: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-500 hover:text-white",
  },
  {
    id: "growth",
    label: "Growth Sample",
    teLabel: "పెరుగుదల నమూనా",
    icon: Ruler,
    style: "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-600 hover:text-white",
  },
  {
    id: "activity",
    label: "Log Activity",
    teLabel: "కార్యకలాపం",
    icon: Activity,
    style: "bg-slate-100 text-[#0B2545] border-slate-200 hover:bg-[#0B2545] hover:text-white",
  },
  {
    id: "harvest",
    label: "List Harvest",
    teLabel: "హార్వెస్ట్ లిస్ట్",
    icon: Store,
    style: "bg-emerald-50 text-[#16A34A] border-emerald-200 hover:bg-[#16A34A] hover:text-white",
  },
];

export function QuickActions() {
  const { openQuickAction, isTelugu } = useFarmerPortal();

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2
          className={cn(
            "font-heading text-sm font-extrabold text-[#0B2545] uppercase tracking-wider",
            isTelugu && "font-telugu"
          )}
        >
          {isTelugu ? "త్వరిత చర్యలు" : "Quick Actions"}
        </h2>
        <span className="text-[11px] text-slate-400">One-tap pond entry</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => openQuickAction(action.id)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition active:scale-[0.98] cursor-pointer",
                action.style,
                isTelugu && "font-telugu"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{isTelugu ? action.teLabel : action.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
