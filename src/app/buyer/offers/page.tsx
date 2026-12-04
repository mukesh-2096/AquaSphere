"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Handshake } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import type { OfferStatus } from "@/models/buyer";
import { cn } from "@/lib/utils";

const STATUS_TABS: ("All" | OfferStatus)[] = [
  "All",
  "Pending",
  "Countered",
  "Accepted",
  "Rejected",
  "Expired",
];

function statusStyle(status: OfferStatus): string {
  if (status === "Accepted") return "bg-emerald-50 text-[#16A34A] border-emerald-200";
  if (status === "Countered") return "bg-sky-50 text-[#0284C7] border-sky-200";
  if (status === "Pending") return "bg-amber-50 text-amber-700 border-amber-200";
  if (status === "Rejected") return "bg-rose-50 text-rose-600 border-rose-200";
  return "bg-slate-100 text-slate-600 border-slate-200";
}

export default function BuyerOffersPage() {
  const { workspace, acceptCounterOffer } = useBuyerPortal();
  const [filter, setFilter] = useState<"All" | OfferStatus>("All");

  const offers = workspace.offers.filter(
    (o) => filter === "All" || o.status === filter
  );

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            My Purchase Offers
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track submitted offers, farmer counter-offers, and full offer revision logs.
          </p>
        </div>

        <Link
          href="/buyer/marketplace"
          className="rounded-full bg-[#0891B2] px-5 py-2 text-xs font-bold text-white hover:bg-[#0B2545]"
        >
          + Submit New Offer
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer",
              filter === tab
                ? "border-[#0891B2] bg-[#0891B2] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-[#0891B2]"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {offers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
            No offers in this status category.
          </div>
        ) : (
          offers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                  <Handshake className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
                      {offer.farmName}
                    </h2>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                        statusStyle(offer.status)
                      )}
                    >
                      {offer.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    {offer.quantityKg.toLocaleString("en-IN")} kg · {offer.countPerKg} count/kg · Landed ₹{offer.effectiveCostPerKg}/kg · {offer.paymentTerms}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="text-right">
                  <p className="font-heading text-lg font-extrabold text-[#0B2545] tabular-nums">
                    ₹{offer.offeredPricePerKg}/kg
                  </p>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    Landed: ₹{offer.buyerLandedCost.toLocaleString("en-IN")}
                  </p>
                </div>

                {offer.status === "Countered" && (
                  <button
                    type="button"
                    onClick={() => acceptCounterOffer(offer.id)}
                    className="rounded-full bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F766E] cursor-pointer"
                  >
                    Accept Counter &amp; Create PO
                  </button>
                )}

                <Link
                  href={`/buyer/offers/${offer.id}`}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-bold text-[#0B2545] hover:border-[#0891B2]"
                >
                  Details
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
