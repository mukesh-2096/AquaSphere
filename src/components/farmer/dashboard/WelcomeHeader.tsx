"use client";

import React from "react";
import Image from "next/image";
import { Calendar, MapPin, Plus } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn } from "@/lib/utils";

export function WelcomeHeader() {
  const {
    user,
    isTelugu,
    farms,
    selectedFarmId,
    setSelectedFarmId,
    visiblePonds,
    selectedPondId,
    setSelectedPondId,
    openQuickAction,
  } = useFarmerPortal();

  return (
    <section className="space-y-4">
      {/* Reference-Inspired Deep Ocean Pond Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0B2545] p-5 text-white shadow-sm sm:p-7">
        <Image
          src="/images/Aerial view of Vannamei shrimp aquaculture pond with aerators at sunrise.jpg"
          alt="Sunrise view of Vannamei shrimp farm ponds"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/80 to-[#0B2545]/30"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#ECFEFF]/85">
              <Calendar className="h-3.5 w-3.5 text-[#67E8F9]" />
              <span>Thursday, 3 December 2026</span>
            </p>
            <h1
              className={cn(
                "mt-2 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl",
                isTelugu && "font-telugu"
              )}
            >
              {isTelugu
                ? `శుభోదయం, ${user.fullName}! 👋`
                : `Good morning, ${user.fullName}! 👋`}
            </h1>
            <p
              className={cn(
                "mt-1 text-sm text-slate-200",
                isTelugu && "font-telugu"
              )}
            >
              {isTelugu
                ? "మీ రొయ్యల ఫామ్‌లలో ఈరోజు పరిస్థితి ఇక్కడ చూడండి."
                : "Here's what's happening across your shrimp farms today."}
            </p>
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#67E8F9]">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {user.orgName} • {user.district}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => openQuickAction("water")}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0B2545] shadow-md transition hover:bg-[#ECFEFF] cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#0891B2]" />
            <span>{isTelugu ? "నమోదు జోడించండి" : "Add Record"}</span>
          </button>
        </div>
      </div>

      {/* Farm & Crop Cycle Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="farm-select" className="text-xs font-bold text-slate-500">
            Farm:
          </label>
          <select
            id="farm-select"
            value={selectedFarmId}
            onChange={(e) => setSelectedFarmId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0B2545] focus:border-[#0891B2] focus:outline-none"
          >
            <option value="all">All Farms (2 farms)</option>
            {farms.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>

          <label htmlFor="crop-select" className="ml-1 text-xs font-bold text-slate-500">
            Crop:
          </label>
          <select
            id="crop-select"
            value={selectedPondId}
            onChange={(e) => setSelectedPondId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0B2545] focus:border-[#0891B2] focus:outline-none"
          >
            {visiblePonds.map((p) => (
              <option key={p.id} value={p.id}>
                {p.pondName} · {p.cropCode} (DOC {p.doc})
              </option>
            ))}
          </select>
        </div>

        <span className="text-[11px] font-medium text-slate-500">
          Showing metrics for{" "}
          <strong className="text-[#0891B2]">
            {visiblePonds.find((p) => p.id === selectedPondId)?.pondName || "Selected crop"}
          </strong>
        </span>
      </div>
    </section>
  );
}
