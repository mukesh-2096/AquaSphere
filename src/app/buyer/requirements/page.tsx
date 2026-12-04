"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ClipboardList, MapPin, Plus } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import type { HarvestListing, PurchaseRequirement } from "@/models/buyer";

function findMatchingListings(
  req: PurchaseRequirement,
  listings: HarvestListing[]
): HarvestListing[] {
  return listings.filter((lot) => {
    const countMatch =
      lot.estCountPerKg >= req.minCountPerKg - 5 &&
      lot.estCountPerKg <= req.maxCountPerKg + 5;
    const priceMatch = lot.expectedPricePerKg <= req.maxPricePerKg + 15;
    const locMatch =
      req.preferredLocations.length === 0 ||
      req.preferredLocations.some((loc) =>
        lot.district.toLowerCase().includes(loc.toLowerCase())
      );
    return countMatch && priceMatch && locMatch;
  });
}

export default function BuyerRequirementsPage() {
  const { workspace, listings } = useBuyerPortal();

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            My Procurement Requirements
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Publish your buying specifications so matching coastal farms can fulfill single or multi-farm orders.
          </p>
        </div>

        <Link
          href="/buyer/requirements/new"
          className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#0B2545]"
        >
          <Plus className="h-4 w-4" />
          New Procurement Requirement
        </Link>
      </div>

      <div className="space-y-5">
        {workspace.requirements.map((req) => {
          const matches = findMatchingListings(req, listings);
          const matchedKg = matches.reduce((sum, l) => sum + l.estQuantityKg, 0);
          const coveragePct = Math.min(
            100,
            Math.round((matchedKg / Math.max(1, req.requiredQuantityKg)) * 100)
          );

          return (
            <div
              key={req.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                    <ClipboardList className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-heading text-lg font-extrabold text-[#0B2545]">
                        {req.species} ·{" "}
                        {req.requiredQuantityKg.toLocaleString("en-IN")} kg
                      </h2>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#16A34A]">
                        {matches.length} Matching Farms ({coveragePct}% supply)
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      Preferred Count: <strong>{req.minCountPerKg}–{req.maxCountPerKg}/kg</strong> · Target Price: <strong>₹{req.minPricePerKg}–₹{req.maxPricePerKg}/kg</strong> · Required by <strong>{req.requiredByDate}</strong>
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {req.purchaseType} · {req.paymentTerms} · {req.collectionMethod}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[#F8FAFC] border border-slate-200 px-3 py-1 text-xs font-bold text-[#0B2545]">
                  {req.preferredLocations.join(" / ")}
                </span>
              </div>

              {/* Rule-Based Matched Harvests */}
              <div className="mt-4">
                <p className="mb-2.5 text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                  Automated Farm Matches (Rule-Based Supply Matching)
                </p>
                {matches.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No active listings currently match all criteria. Check Marketplace for partial matches.
                  </p>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((lot) => (
                      <Link
                        key={lot.id}
                        href={`/buyer/marketplace/${lot.id}`}
                        className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 transition hover:border-[#0891B2] hover:bg-white"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-xs text-[#0B2545]">
                              {lot.farmName}
                            </span>
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                          </div>
                          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                            <MapPin className="h-3 w-3 text-[#0891B2]" />
                            {lot.district}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2 text-xs">
                          <span className="font-semibold text-slate-600 tabular-nums">
                            {lot.estQuantityKg.toLocaleString("en-IN")} kg · {lot.estCountPerKg}/kg
                          </span>
                          <span className="font-extrabold text-[#0891B2] tabular-nums">
                            ₹{lot.expectedPricePerKg}/kg
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
