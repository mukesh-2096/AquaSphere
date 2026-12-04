"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar as CalendarIcon, MapPin } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// Dec 1, 2026 is Tuesday (index 1 in Mon-Sun grid)
const DEC_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export default function BuyerUpcomingHarvestsPage() {
  const { listings, workspace } = useBuyerPortal();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const expectedByDay = new Map<number, typeof listings>();
  for (const lot of listings) {
    const day = Number(lot.expectedHarvestDate.split("-")[2]);
    if (!Number.isNaN(day)) {
      const arr = expectedByDay.get(day) ?? [];
      arr.push(lot);
      expectedByDay.set(day, arr);
    }
  }

  const confirmedByDay = new Map<number, typeof workspace.orders>();
  for (const ord of workspace.orders) {
    const match = ord.collectionDate.match(/\d+/);
    const day = match ? Number(match[0]) : NaN;
    if (!Number.isNaN(day)) {
      const arr = confirmedByDay.get(day) ?? [];
      arr.push(ord);
      confirmedByDay.set(day, arr);
    }
  }

  const displayedListings = selectedDay
    ? expectedByDay.get(selectedDay) ?? []
    : listings;

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Upcoming Harvest Calendar
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            December 2026 procurement schedule — distinguishing expected farmer harvest dates from confirmed collection dates.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-[#0891B2]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0891B2]" />
            Expected Harvest
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#16A34A]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
            Confirmed Collection
          </span>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Calendar Grid */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-heading text-base font-extrabold text-[#0B2545]">
              <CalendarIcon className="h-4 w-4 text-[#0891B2]" />
              December 2026
            </h2>
            {selectedDay && (
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="text-xs font-bold text-[#0891B2] hover:underline cursor-pointer"
              >
                Show all dates
              </button>
            )}
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-bold text-slate-400">
            {WEEKDAYS.map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-7 gap-2">
            <div />
            {DEC_DAYS.map((day) => {
              const hasExpected = expectedByDay.has(day);
              const hasConfirmed = confirmedByDay.has(day);
              const isSelected = selectedDay === day;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(isSelected ? null : day)}
                  className={cn(
                    "flex h-14 flex-col items-center justify-between rounded-xl border p-1.5 text-xs font-bold transition cursor-pointer",
                    isSelected
                      ? "border-[#0891B2] bg-[#ECFEFF] text-[#0B2545]"
                      : "border-slate-100 bg-[#F8FAFC] text-[#0B2545] hover:border-slate-300"
                  )}
                >
                  <span>{day}</span>
                  <div className="flex gap-1">
                    {hasExpected && (
                      <span className="h-2 w-2 rounded-full bg-[#0891B2]" />
                    )}
                    {hasConfirmed && (
                      <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scheduled Harvests List */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
              {selectedDay
                ? `Harvests on ${selectedDay} Dec 2026`
                : "Upcoming Expected Harvests"}
            </h3>

            <div className="mt-4 space-y-3">
              {displayedListings.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No expected farm harvests listed on this date.
                </p>
              ) : (
                displayedListings.map((lot) => (
                  <Link
                    key={lot.id}
                    href={`/buyer/marketplace/${lot.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3 transition hover:border-[#0891B2]/40 hover:bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 flex-col items-center justify-center rounded-xl bg-[#0891B2] text-white">
                        <span className="text-sm font-extrabold leading-none">
                          {lot.expectedHarvestDate.split("-")[2]}
                        </span>
                        <span className="text-[9px] font-bold uppercase">DEC</span>
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-[#0B2545]">
                          {lot.farmName}
                        </p>
                        <p className="text-[11px] text-slate-500 tabular-nums">
                          {lot.estQuantityKg.toLocaleString("en-IN")} kg ·{" "}
                          {lot.estCountPerKg} count
                        </p>
                        <p className="flex items-center gap-1 text-[10px] text-slate-400">
                          <MapPin className="h-3 w-3" />
                          {lot.district}
                        </p>
                      </div>
                    </div>
                    <span className="font-heading text-xs font-extrabold text-[#0891B2]">
                      ₹{lot.expectedPricePerKg}/kg
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-5">
            <h3 className="font-heading text-sm font-extrabold text-[#0B2545]">
              Confirmed Collection Schedule
            </h3>
            <div className="mt-3 space-y-2">
              {workspace.orders.map((ord) => (
                <Link
                  key={ord.id}
                  href={`/buyer/orders/${ord.id}`}
                  className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs shadow-2xs"
                >
                  <div>
                    <p className="font-bold text-[#0B2545]">{ord.farmName}</p>
                    <p className="text-[11px] text-slate-500">
                      {ord.orderNumber} · {ord.agreedQuantityKg.toLocaleString("en-IN")} kg
                    </p>
                  </div>
                  <span className="font-bold text-[#16A34A]">
                    {ord.collectionDate}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
