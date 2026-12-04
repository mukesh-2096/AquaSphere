"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Info, Loader2, RotateCcw } from "lucide-react";
import type { HarvestListing } from "@/models/buyer";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";

const PAYMENT_TERMS = [
  "Immediate payment",
  "Within 3 days",
  "Within 7 days",
  "Within 15 days",
];

export function SubmitOfferForm({ listing }: { listing: HarvestListing }) {
  const router = useRouter();
  const { submitOffer } = useBuyerPortal();

  const [quantityKg, setQuantityKg] = useState(listing.estQuantityKg);
  const [offeredPricePerKg, setOfferedPricePerKg] = useState(
    listing.expectedPricePerKg
  );
  const [transportPaidBy, setTransportPaidBy] = useState<
    "Buyer" | "Farmer" | "Split"
  >("Buyer");
  const [transportCharges, setTransportCharges] = useState(
    listing.estTransportCost
  );
  const [sellerDeductions, setSellerDeductions] = useState(500);
  const [buyerHandlingCharges, setBuyerHandlingCharges] = useState(
    listing.estHandlingCost
  );
  const [paymentTerms, setPaymentTerms] = useState(listing.paymentPreference);
  const [requiredCountRange, setRequiredCountRange] = useState(
    `${listing.estCountPerKg - 2}–${listing.estCountPerKg + 2} count/kg`
  );
  const [collectionDate, setCollectionDate] = useState(listing.harvestDateLabel);
  const [quantityTolerance, setQuantityTolerance] = useState("±5%");
  const [qualityRequirements, setQualityRequirements] = useState(
    "Firm shell, clean chilled icing at pond bund, zero off-odor"
  );
  const [rejectionConditions, setRejectionConditions] = useState(
    "Soft shell > 3% or count deviation > 4/kg"
  );
  const [deductionBreakdown, setDeductionBreakdown] = useState(
    "Ice & crate sorting deduction"
  );
  const [offerExpiry, setOfferExpiry] = useState(listing.validUntil);
  const [additionalTerms, setAdditionalTerms] = useState(
    "Digital platform weighment at farm gate"
  );
  const [submitting, setSubmitting] = useState(false);

  const grossValue = Math.max(0, Math.round(quantityKg * offeredPricePerKg));
  const farmerTransportShare =
    transportPaidBy === "Farmer"
      ? transportCharges
      : transportPaidBy === "Split"
        ? Math.round(transportCharges / 2)
        : 0;
  const buyerTransportShare =
    transportPaidBy === "Buyer"
      ? transportCharges
      : transportPaidBy === "Split"
        ? Math.round(transportCharges / 2)
        : 0;

  const farmerNetRealization = Math.max(
    0,
    grossValue - sellerDeductions - farmerTransportShare
  );
  const buyerLandedCost =
    grossValue - sellerDeductions + buyerTransportShare + buyerHandlingCharges;
  const effectiveCostPerKg =
    quantityKg > 0 ? (buyerLandedCost / quantityKg).toFixed(2) : "0.00";

  const resetExample = () => {
    setQuantityKg(listing.estQuantityKg);
    setOfferedPricePerKg(listing.expectedPricePerKg);
    setTransportPaidBy("Buyer");
    setTransportCharges(listing.estTransportCost);
    setSellerDeductions(500);
    setBuyerHandlingCharges(listing.estHandlingCost);
    setPaymentTerms(listing.paymentPreference);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quantityKg <= 0 || offeredPricePerKg <= 0) return;
    setSubmitting(true);
    try {
      const offer = await submitOffer({
        listing,
        quantityKg,
        offeredPricePerKg,
        transportPaidBy,
        transportCharges,
        sellerDeductions,
        buyerHandlingCharges,
        paymentTerms,
        requiredCountRange,
        collectionDate,
        quantityTolerance,
        qualityRequirements,
        rejectionConditions,
        deductionBreakdown,
        offerExpiry,
        additionalTerms,
      });
      router.push(`/buyer/offers/${offer.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-heading text-lg font-extrabold text-[#0B2545]">
            Submit Purchase Offer
          </h3>
          <p className="text-xs text-slate-500">
            {listing.farmName} · {listing.estCountPerKg} count/kg · {listing.district}
          </p>
        </div>
        <button
          type="button"
          onClick={resetExample}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Pricing & Logistics */}
      <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Required Quantity (kg)
          </label>
          <input
            type="number"
            min={100}
            value={quantityKg}
            onChange={(e) => setQuantityKg(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-sm font-bold text-[#0B2545] tabular-nums outline-none focus:border-[#0891B2] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Offered Price (₹/kg)
          </label>
          <input
            type="number"
            min={100}
            value={offeredPricePerKg}
            onChange={(e) => setOfferedPricePerKg(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-sm font-bold text-[#0B2545] tabular-nums outline-none focus:border-[#0891B2] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Transport Paid By
          </label>
          <select
            value={transportPaidBy}
            onChange={(e) =>
              setTransportPaidBy(e.target.value as "Buyer" | "Farmer" | "Split")
            }
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
          >
            <option value="Buyer">Buyer</option>
            <option value="Farmer">Farmer</option>
            <option value="Split">Split (50/50)</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Transport Charges (₹)
          </label>
          <input
            type="number"
            min={0}
            value={transportCharges}
            onChange={(e) => setTransportCharges(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-sm font-bold text-[#0B2545] tabular-nums outline-none focus:border-[#0891B2]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Agreed Seller Deductions (₹)
          </label>
          <input
            type="number"
            min={0}
            value={sellerDeductions}
            onChange={(e) => setSellerDeductions(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-sm font-bold text-[#0B2545] tabular-nums outline-none focus:border-[#0891B2]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Buyer Handling Charges (₹)
          </label>
          <input
            type="number"
            min={0}
            value={buyerHandlingCharges}
            onChange={(e) => setBuyerHandlingCharges(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-sm font-bold text-[#0B2545] tabular-nums outline-none focus:border-[#0891B2]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Payment Terms
          </label>
          <select
            value={paymentTerms}
            onChange={(e) => setPaymentTerms(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
          >
            {PAYMENT_TERMS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Collection Date
          </label>
          <input
            type="text"
            value={collectionDate}
            onChange={(e) => setCollectionDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Required Count Range
          </label>
          <input
            type="text"
            value={requiredCountRange}
            onChange={(e) => setRequiredCountRange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Quantity Tolerance &amp; Expiry
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={quantityTolerance}
              onChange={(e) => setQuantityTolerance(e.target.value)}
              placeholder="±5%"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
            />
            <input
              type="text"
              value={offerExpiry}
              onChange={(e) => setOfferExpiry(e.target.value)}
              placeholder="Offer expiry"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Quality Requirements &amp; Rejection Conditions
          </label>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              type="text"
              value={qualityRequirements}
              onChange={(e) => setQualityRequirements(e.target.value)}
              placeholder="Quality acceptance criteria"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B2545] outline-none focus:border-[#0891B2]"
            />
            <input
              type="text"
              value={rejectionConditions}
              onChange={(e) => setRejectionConditions(e.target.value)}
              placeholder="Rejection conditions"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B2545] outline-none focus:border-[#0891B2]"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Deduction Breakdown &amp; Additional Terms
          </label>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              type="text"
              value={deductionBreakdown}
              onChange={(e) => setDeductionBreakdown(e.target.value)}
              placeholder="Deduction reason"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B2545] outline-none focus:border-[#0891B2]"
            />
            <input
              type="text"
              value={additionalTerms}
              onChange={(e) => setAdditionalTerms(e.target.value)}
              placeholder="Additional pickup or weighment notes"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B2545] outline-none focus:border-[#0891B2]"
            />
          </div>
        </div>
      </div>

      {/* Live Procurement Economics Calculator */}
      <div className="mt-5 rounded-2xl border border-[#0891B2]/20 bg-[#ECFEFF]/60 p-4 space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-600">Gross Purchase Value</span>
          <strong className="text-[#0B2545] tabular-nums">
            ₹{grossValue.toLocaleString("en-IN")}
          </strong>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Estimated Farmer Net Realization</span>
          <strong className="text-[#0F766E] tabular-nums">
            ₹{farmerNetRealization.toLocaleString("en-IN")}
          </strong>
        </div>
        <div className="flex justify-between border-t border-[#0891B2]/15 pt-2 text-sm">
          <span className="font-bold text-[#0B2545]">Estimated Buyer Landed Cost</span>
          <strong className="font-heading font-extrabold text-[#0B2545] tabular-nums">
            ₹{buyerLandedCost.toLocaleString("en-IN")}
          </strong>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-[#0891B2]">
            Effective Buyer Cost / kg
          </span>
          <strong className="font-heading text-sm font-extrabold text-[#0891B2] tabular-nums">
            ₹{effectiveCostPerKg}/kg
          </strong>
        </div>
        <p className="flex items-start gap-1.5 pt-1 text-[10px] text-slate-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0891B2]" />
          Assumes stated seller deductions reduce the amount payable to the farmer; unknown charges must be agreed separately.
        </p>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2545] py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#0891B2] disabled:opacity-60 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Structured Offer...
          </>
        ) : (
          <>
            <CheckCircle2 className="h-4 w-4" />
            Submit Purchase Offer to {listing.farmName}
          </>
        )}
      </button>
    </form>
  );
}
