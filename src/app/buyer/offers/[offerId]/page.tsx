"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, History } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";

export default function BuyerOfferDetailPage() {
  const params = useParams<{ offerId: string }>();
  const { workspace, acceptCounterOffer, sendCounterOffer, cancelOffer } =
    useBuyerPortal();

  const offer =
    workspace.offers.find((o) => o.id === params.offerId) ?? workspace.offers[0];

  const [counterPrice, setCounterPrice] = useState(offer?.offeredPricePerKg ?? 450);
  const [counterQty, setCounterQty] = useState(offer?.quantityKg ?? 1500);
  const [note, setNote] = useState("Revised price after checking size grading.");

  if (!offer) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">Offer not found.</div>
    );
  }

  const canNegotiate =
    offer.status === "Pending" || offer.status === "Countered";

  const handleCounter = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendCounterOffer(offer.id, counterPrice, counterQty, note);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        href="/buyer/offers"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to My Offers
      </Link>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h1 className="font-heading text-xl font-extrabold text-[#0B2545]">
                  {offer.farmName} · {offer.pondLabel}
                </h1>
                <p className="text-xs text-slate-500">
                  {offer.district} · {offer.species} · {offer.requiredCountRange}
                </p>
              </div>
              <span className="rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-extrabold text-[#0891B2]">
                {offer.status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
              <div>
                <p className="text-slate-400">Quantity</p>
                <p className="font-bold text-[#0B2545] tabular-nums">
                  {offer.quantityKg.toLocaleString("en-IN")} kg ({offer.quantityTolerance})
                </p>
              </div>
              <div>
                <p className="text-slate-400">Offered Price</p>
                <p className="font-bold text-[#0891B2] tabular-nums">
                  ₹{offer.offeredPricePerKg}/kg
                </p>
              </div>
              <div>
                <p className="text-slate-400">Landed Cost / kg</p>
                <p className="font-bold text-[#0B2545] tabular-nums">
                  ₹{offer.effectiveCostPerKg}/kg
                </p>
              </div>
              <div>
                <p className="text-slate-400">Collection Date</p>
                <p className="font-bold text-[#0B2545]">{offer.collectionDate}</p>
              </div>
              <div>
                <p className="text-slate-400">Payment Terms</p>
                <p className="font-bold text-[#0B2545]">{offer.paymentTerms}</p>
              </div>
              <div>
                <p className="text-slate-400">Offer Expiry</p>
                <p className="font-bold text-[#0B2545]">{offer.offerExpiry}</p>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-xl bg-[#F8FAFC] p-4 text-xs">
              <p>
                <strong>Quality Requirements:</strong> {offer.qualityRequirements}
              </p>
              <p>
                <strong>Rejection Conditions:</strong> {offer.rejectionConditions}
              </p>
              <p>
                <strong>Deductions:</strong> {offer.deductionBreakdown} (₹
                {offer.sellerDeductions.toLocaleString("en-IN")})
              </p>
            </div>
          </div>

          {/* Revision History */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
            <h2 className="flex items-center gap-2 font-heading text-base font-extrabold text-[#0B2545]">
              <History className="h-4 w-4 text-[#0891B2]" />
              Offer Revision History
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Every counter and revision is permanently logged so agreed terms are transparent.
            </p>
            <div className="mt-4 space-y-3">
              {offer.revisions.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#0B2545]">
                      {rev.actor} Revision
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {rev.timestamp}
                    </span>
                  </div>
                  <p className="mt-1 font-bold text-[#0891B2] tabular-nums">
                    ₹{rev.pricePerKg}/kg · {rev.quantityKg.toLocaleString("en-IN")} kg
                  </p>
                  <p className="mt-1 text-slate-600">{rev.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-4 lg:col-span-5">
          {offer.status === "Countered" && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
                Farmer Countered at ₹{offer.offeredPricePerKg}/kg
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Accept these terms to immediately generate a Purchase Order.
              </p>
              <button
                type="button"
                onClick={() => acceptCounterOffer(offer.id)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] py-2.5 text-xs font-bold text-white hover:bg-[#0F766E] cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                Accept &amp; Generate Purchase Order
              </button>
            </div>
          )}

          {canNegotiate && (
            <form
              onSubmit={handleCounter}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3"
            >
              <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
                Send Revised Counter Offer
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-600">
                    Price (₹/kg)
                  </label>
                  <input
                    type="number"
                    value={counterPrice}
                    onChange={(e) => setCounterPrice(Number(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0B2545]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-600">
                    Quantity (kg)
                  </label>
                  <input
                    type="number"
                    value={counterQty}
                    onChange={(e) => setCounterQty(Number(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0B2545]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">
                  Revision Note
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs text-[#0B2545]"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-[#0891B2] py-2.5 text-xs font-bold text-white hover:bg-[#0B2545] cursor-pointer"
                >
                  Send Revision
                </button>
                <button
                  type="button"
                  onClick={() => cancelOffer(offer.id)}
                  className="rounded-full border border-rose-200 px-4 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  Withdraw
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
