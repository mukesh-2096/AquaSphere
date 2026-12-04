"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Calendar,
  Droplets,
  FileCheck2,
  MapPin,
  ShieldAlert,
  Waves,
} from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { SubmitOfferForm } from "@/components/buyer/marketplace/SubmitOfferForm";
import { cn } from "@/lib/utils";

export default function BuyerHarvestDetailsPage() {
  const params = useParams<{ listingId: string }>();
  const { listings, workspace, toggleSaveListing } = useBuyerPortal();

  const listing =
    listings.find((l) => l.id === params.listingId) ?? listings[0];
  const isSaved = workspace.savedListingIds.includes(listing.id);

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/buyer/marketplace"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Marketplace
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleSaveListing(listing.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition cursor-pointer",
              isSaved
                ? "border-[#0891B2] bg-[#ECFEFF] text-[#0891B2]"
                : "border-slate-200 bg-white text-[#0B2545]"
            )}
          >
            <Bookmark className={cn("h-3.5 w-3.5", isSaved && "fill-current")} />
            {isSaved ? "Saved Harvest" : "Save Harvest"}
          </button>
          <Link
            href={`/buyer/compare?ids=${listing.id}`}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0B2545] hover:border-[#0891B2]"
          >
            Compare Landed Cost
          </Link>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left: Harvest Details + Crop Traceability */}
        <div className="space-y-6 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
            <div className="relative h-56 w-full bg-slate-100">
              <Image
                src={listing.imageUrl}
                alt={`${listing.farmName} shrimp harvest`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0891B2] px-2.5 py-0.5 text-[10px] font-bold">
                    <BadgeCheck className="h-3 w-3" />
                    {listing.verificationTags.join(" · ")}
                  </span>
                  <h1 className="mt-1.5 font-heading text-2xl font-extrabold">
                    {listing.farmName} · {listing.pondLabel}
                  </h1>
                  <p className="flex items-center gap-1 text-xs text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-[#67E8F9]" />
                    {listing.district}, {listing.state} · Reliability {listing.reliabilityScore}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-slate-200">Farmer Asking Price</p>
                  <p className="font-heading text-2xl font-extrabold text-[#67E8F9] tabular-nums">
                    ₹{listing.expectedPricePerKg}/kg
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 text-xs">
              <div>
                <p className="text-slate-400 font-semibold">Species</p>
                <p className="mt-0.5 font-bold text-[#0B2545]">{listing.species}</p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">Available Quantity</p>
                <p className="mt-0.5 font-bold text-[#0B2545] tabular-nums">
                  {listing.estQuantityKg.toLocaleString("en-IN")} kg
                </p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">Minimum Order</p>
                <p className="mt-0.5 font-bold text-[#0B2545] tabular-nums">
                  {listing.minOrderKg.toLocaleString("en-IN")} kg
                </p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">Est. Count &amp; Weight</p>
                <p className="mt-0.5 font-bold text-[#0B2545] tabular-nums">
                  {listing.estCountPerKg}/kg ({listing.avgWeightG} g)
                </p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">Expected Harvest</p>
                <p className="mt-0.5 flex items-center gap-1 font-bold text-[#0B2545]">
                  <Calendar className="h-3.5 w-3.5 text-[#0891B2]" />
                  {listing.harvestDateLabel} ({listing.harvestType})
                </p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold">Collection &amp; Terms</p>
                <p className="mt-0.5 font-bold text-[#0F766E]">
                  {listing.collectionMethod} · {listing.paymentPreference}
                </p>
              </div>
            </div>
          </div>

          {/* Crop Traceability Panel */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#0891B2] uppercase">
                  Crop Traceability
                </p>
                <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
                  Farmer-Shared Crop Records
                </h2>
              </div>
              <Waves className="h-5 w-5 text-[#0891B2]" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
              <div className="rounded-xl bg-[#F8FAFC] p-3">
                <p className="text-slate-400">Days of Culture</p>
                <p className="mt-0.5 font-bold text-[#0B2545]">
                  {listing.traceability.doc} days
                </p>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3">
                <p className="text-slate-400">Latest Sampling</p>
                <p className="mt-0.5 font-bold text-[#0B2545]">
                  {listing.traceability.latestSamplingDate}
                </p>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3">
                <p className="text-slate-400">Avg. Body Weight</p>
                <p className="mt-0.5 font-bold text-[#0B2545]">
                  {listing.traceability.avgBodyWeightG} g
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-100 bg-[#ECFEFF]/50 p-3.5 text-xs">
              <p className="flex items-center gap-1.5 font-bold text-[#0B2545]">
                <Droplets className="h-4 w-4 text-[#0891B2]" />
                Shared Water Quality Summary
              </p>
              <div className="mt-2 grid grid-cols-4 gap-2 text-center">
                <div className="rounded-lg bg-white py-2">
                  <p className="text-[10px] text-slate-400">pH</p>
                  <p className="font-bold text-[#0B2545]">
                    {listing.traceability.waterSummary.ph}
                  </p>
                </div>
                <div className="rounded-lg bg-white py-2">
                  <p className="text-[10px] text-slate-400">DO (mg/L)</p>
                  <p className="font-bold text-[#0B2545]">
                    {listing.traceability.waterSummary.doMgL}
                  </p>
                </div>
                <div className="rounded-lg bg-white py-2">
                  <p className="text-[10px] text-slate-400">Salinity</p>
                  <p className="font-bold text-[#0B2545]">
                    {listing.traceability.waterSummary.salinityPpt} ppt
                  </p>
                </div>
                <div className="rounded-lg bg-white py-2">
                  <p className="text-[10px] text-slate-400">Temp</p>
                  <p className="font-bold text-[#0B2545]">
                    {listing.traceability.waterSummary.tempC} °C
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3.5 py-2.5 text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-[#0B2545]">
                <FileCheck2 className="h-4 w-4 text-[#0F766E]" />
                Laboratory Report
              </span>
              <span className="font-bold text-[#0F766E]">
                {listing.traceability.labReportUploaded
                  ? listing.traceability.labReportName || "Uploaded"
                  : "Not uploaded"}
              </span>
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-[11px] text-slate-500">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
              Farmer-shared records improve transparency but do not independently certify food safety or export eligibility. Private farmer expenses and competing buyer offers remain confidential.
            </p>
          </div>
        </div>

        {/* Right: Structured Offer Form */}
        <div className="lg:col-span-6">
          <SubmitOfferForm listing={listing} />
        </div>
      </div>
    </div>
  );
}
