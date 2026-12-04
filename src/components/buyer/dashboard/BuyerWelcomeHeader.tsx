"use client";

import React from "react";
import Link from "next/link";
import { Calendar, MapPin, Plus, Scale, Store } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { cn } from "@/lib/utils";

const LOCATIONS = [
  "All Andhra Pradesh",
  "Bapatla",
  "Nellore",
  "West Godavari",
  "Krishna",
  "Prakasam",
];

const RANGES = ["Last 30 Days", "Last 14 Days", "This Quarter"];

export function BuyerWelcomeHeader() {
  const {
    user,
    isTelugu,
    selectedLocation,
    setSelectedLocation,
    selectedRange,
    setSelectedRange,
  } = useBuyerPortal();

  return (
    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <h1
          className={cn(
            "font-heading text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-[28px]",
            isTelugu && "font-telugu"
          )}
        >
          {isTelugu
            ? `శుభోదయం, ${user.fullName}! 👋`
            : `Good morning, ${user.fullName}! 👋`}
        </h1>
        <p className={cn("mt-1 text-sm text-slate-600", isTelugu && "font-telugu")}>
          {isTelugu
            ? "ధృవీకరించబడిన రైతుల నుండి తాజా రొయ్యల పంటలను నేరుగా కొనుగోలు చేయండి."
            : "Source fresh, traceable shrimp directly from verified farmers."}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Link
            href="/buyer/marketplace"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0891B2] px-4 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#0B2545]"
          >
            <Store className="h-3.5 w-3.5" />
            Explore Harvests
          </Link>
          <Link
            href="/buyer/requirements/new"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-[#0B2545] transition hover:border-[#0891B2] hover:text-[#0891B2]"
          >
            <Plus className="h-3.5 w-3.5 text-[#0891B2]" />
            Post Requirement
          </Link>
          <Link
            href="/buyer/compare"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-[#0B2545] transition hover:border-[#0891B2] hover:text-[#0891B2]"
          >
            <Scale className="h-3.5 w-3.5 text-[#0F766E]" />
            Compare Landed Cost
          </Link>
        </div>
      </div>

      {/* Location & Date Range Selectors (matching reference image) */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-2xs">
          <MapPin className="mr-2 h-4 w-4 text-[#0891B2]" />
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            aria-label="Filter by sourcing district"
            className="bg-transparent pr-2 text-xs font-semibold text-[#0B2545] outline-none cursor-pointer"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-2xs">
          <Calendar className="mr-2 h-4 w-4 text-slate-500" />
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            aria-label="Select date range"
            className="bg-transparent pr-2 text-xs font-semibold text-[#0B2545] outline-none cursor-pointer"
          >
            {RANGES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
