"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn, formatNumberIN } from "@/lib/utils";

export function ActivePonds() {
  const { visiblePonds, selectedPondId, setSelectedPondId, isTelugu } = useFarmerPortal();

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2
            className={cn(
              "font-heading text-lg font-extrabold text-[#0B2545]",
              isTelugu && "font-telugu"
            )}
          >
            {isTelugu ? "నా క్రియాశీల చెరువులు" : "My Active Ponds"}
          </h2>
          <p className="text-xs text-slate-500">
            Click a pond to inspect its water quality, growth, and economics
          </p>
        </div>
        <Link
          href="/farmer/ponds"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#0891B2] hover:underline"
        >
          <span>View all ponds</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {visiblePonds.map((pond) => {
          const pct = Math.min(100, Math.round((pond.doc / pond.plannedDays) * 100));
          const active = pond.id === selectedPondId;

          return (
            <button
              key={pond.id}
              type="button"
              onClick={() => setSelectedPondId(pond.id)}
              className={cn(
                "rounded-2xl border p-4 text-left transition cursor-pointer",
                active
                  ? "border-[#0891B2] bg-[#ECFEFF]/50 ring-2 ring-[#0891B2]/15"
                  : "border-slate-200/80 bg-[#F8FAFC] hover:border-[#0891B2]/40 hover:bg-white"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
                    {pond.pondName}
                  </h3>
                  <p className="text-xs font-medium text-[#0F766E]">
                    {pond.species} · {pond.status}
                  </p>
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#0891B2] shadow-2xs">
                  {pond.cropCode}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="block text-[11px] text-slate-500">DOC</span>
                  <span className="font-heading font-bold text-[#0B2545] tabular-nums">
                    {pond.doc} days
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">Avg. weight</span>
                  <span className="font-heading font-bold text-[#0B2545] tabular-nums">
                    {pond.avgWeightG} g
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">Est. biomass</span>
                  <span className="font-heading font-bold text-[#0B2545] tabular-nums">
                    {formatNumberIN(pond.estBiomassKg)} kg
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-500">
                    Planned {pond.plannedDays}-day crop cycle
                  </span>
                  <span className="text-[#0891B2] tabular-nums">{pct}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0891B2] to-[#0F766E] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] text-slate-400">
        The progress bar represents elapsed time against the farmer&apos;s planned crop
        duration, not a guarantee of harvest readiness.
      </p>
    </section>
  );
}
