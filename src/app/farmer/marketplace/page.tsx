"use client";

import React from "react";
import { MapPin, Plus } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";

const MARKET_LOTS = [
  {
    id: "m1",
    location: "Bhimavaram, West Godavari",
    qty: "1,500 kg",
    count: "40/kg",
    price: "₹425/kg",
    status: "Upcoming harvest",
  },
  {
    id: "m2",
    location: "Nellore, Andhra Pradesh",
    qty: "2,000 kg",
    count: "50/kg",
    price: "₹390/kg",
    status: "Ready for harvest",
  },
];

export default function FarmerMarketplacePage() {
  const { openQuickAction } = useFarmerPortal();

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Marketplace
          </h1>
          <p className="text-sm text-slate-600">
            Sample Vannamei shrimp listings and market reference rates across Andhra Pradesh.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openQuickAction("harvest")}
          className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0B2545] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>List Harvest</span>
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {MARKET_LOTS.map((lot) => (
          <div
            key={lot.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-bold text-[#0891B2]">
                  {lot.status}
                </span>
                <h2 className="mt-3 font-heading text-lg font-bold text-[#0B2545]">
                  Vannamei Shrimp · {lot.count}
                </h2>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#0891B2]" />
                  <span>{lot.location}</span>
                </p>
              </div>
              <p className="font-heading text-2xl font-extrabold text-[#0F766E]">
                {lot.price}
              </p>
            </div>
            <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
              Quantity: <strong className="text-[#0B2545]">{lot.qty}</strong> · Sample
              demonstration data
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
