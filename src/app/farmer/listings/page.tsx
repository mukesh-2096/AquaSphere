"use client";

import React from "react";
import Link from "next/link";
import { Plus, Tag } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { formatNumberIN } from "@/lib/utils";

export default function FarmerListingsPage() {
  const { selectedPond, openQuickAction } = useFarmerPortal();

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">My Listings</h1>
          <p className="text-sm text-slate-600">
            Publish upcoming pond harvests and monitor buyer interest.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openQuickAction("harvest")}
          className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0B2545] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Harvest Listing</span>
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
              <Tag className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-[#0B2545]">
                {selectedPond.pondName} · Vannamei ({selectedPond.estCountPerKg}/kg)
              </h2>
              <p className="text-xs text-slate-500">
                {formatNumberIN(selectedPond.estBiomassKg)} kg est. · 2 buyer offers received
              </p>
            </div>
          </div>

          <Link
            href="/farmer/offers"
            className="rounded-full bg-[#0B2545] px-5 py-2 text-xs font-bold text-white hover:bg-[#0891B2]"
          >
            Compare Offers →
          </Link>
        </div>
      </div>
    </div>
  );
}
