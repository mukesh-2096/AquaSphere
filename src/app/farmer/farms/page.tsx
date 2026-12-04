"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Plus, Sprout } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { ActivePonds } from "@/components/farmer/dashboard/ActivePonds";

export default function FarmerFarmsPage() {
  const { farms, user, openQuickAction } = useFarmerPortal();

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">My Farms</h1>
          <p className="text-sm text-slate-600">
            Registered aquaculture farms under {user.orgName}
          </p>
        </div>
        <button
          type="button"
          onClick={() => openQuickAction("activity")}
          className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#0B2545] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Log Farm Activity</span>
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {farms.map((farm) => (
          <div
            key={farm.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                  <Sprout className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#0B2545]">
                    {farm.name}
                  </h2>
                  <p className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#0891B2]" />
                    <span>{farm.location}</span>
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#16A34A]">
                {farm.activeCrops} Active Crops
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
              <span className="font-semibold text-slate-600">
                Total Ponds: <strong className="text-[#0B2545]">{farm.pondCount}</strong>
              </span>
              <Link
                href="/farmer/ponds"
                className="font-bold text-[#0891B2] hover:underline"
              >
                Inspect Ponds →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <ActivePonds />
    </div>
  );
}
