"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";

export default function BuyerNegotiationsPage() {
  const { workspace, acceptCounterOffer } = useBuyerPortal();
  const activeThreads = workspace.offers.filter(
    (o) => o.status === "Pending" || o.status === "Countered"
  );

  return (
    <div className="mx-auto max-w-[1280px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Active Negotiations
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Review active price &amp; logistics discussions with transparent revision timelines.
        </p>
      </div>

      <div className="space-y-4">
        {activeThreads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
            No active negotiations right now.
          </div>
        ) : (
          activeThreads.map((offer) => (
            <div
              key={offer.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="h-4 w-4 text-[#0891B2]" />
                  <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
                    {offer.farmName} · {offer.quantityKg.toLocaleString("en-IN")} kg ({offer.countPerKg}/kg)
                  </h2>
                </div>
                <span className="rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-bold text-[#0891B2]">
                  {offer.status} · ₹{offer.offeredPricePerKg}/kg
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {offer.revisions.map((rev) => (
                  <div
                    key={rev.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] px-3.5 py-2 text-xs"
                  >
                    <div>
                      <strong className="text-[#0B2545]">{rev.actor}:</strong>{" "}
                      <span className="text-slate-600">{rev.note}</span>
                    </div>
                    <span className="font-bold text-[#0891B2] tabular-nums">
                      ₹{rev.pricePerKg}/kg · {rev.timestamp}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap justify-end gap-2">
                {offer.status === "Countered" && (
                  <button
                    type="button"
                    onClick={() => acceptCounterOffer(offer.id)}
                    className="rounded-full bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F766E] cursor-pointer"
                  >
                    Accept Counter Offer
                  </button>
                )}
                <Link
                  href={`/buyer/offers/${offer.id}`}
                  className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-[#0B2545] hover:border-[#0891B2]"
                >
                  Send Revised Offer →
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
