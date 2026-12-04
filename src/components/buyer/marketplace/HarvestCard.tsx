"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Bookmark,
  Calendar,
  MapPin,
  Scale,
  Waves,
} from "lucide-react";
import type { HarvestListing } from "@/models/buyer";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { cn } from "@/lib/utils";

interface HarvestCardProps {
  listing: HarvestListing;
  selectedForCompare?: boolean;
  onToggleCompare?: (id: string) => void;
}

export function HarvestCard({
  listing,
  selectedForCompare = false,
  onToggleCompare,
}: HarvestCardProps) {
  const { workspace, toggleSaveListing } = useBuyerPortal();
  const isSaved = workspace.savedListingIds.includes(listing.id);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs transition hover:border-[#0891B2]/50 hover:shadow-md">
      {/* Top Image */}
      <div className="relative h-44 w-full bg-slate-100">
        <Image
          src={listing.imageUrl}
          alt={`${listing.farmName} shrimp harvest`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0B2545]/85 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            <BadgeCheck className="h-3 w-3 text-[#67E8F9]" />
            {listing.harvestType} Harvest · DOC {listing.doc}d
          </span>

          <button
            type="button"
            onClick={() => toggleSaveListing(listing.id)}
            aria-label={isSaved ? "Remove bookmark" : "Save harvest"}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-xs transition cursor-pointer",
              isSaved
                ? "bg-[#0891B2] text-white"
                : "bg-white/90 text-[#0B2545] hover:bg-white"
            )}
          >
            <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
          </button>
        </div>

        <div className="absolute bottom-2.5 left-3">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-[#0F766E] shadow-xs">
            {listing.verificationTags[0] || "Farm Verified"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
                {listing.farmName}
              </h3>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-[#0891B2]" />
                {listing.district}, {listing.state}
              </p>
            </div>
            <div className="text-right">
              <p className="font-heading text-lg font-extrabold text-[#0891B2] tabular-nums">
                ₹{listing.expectedPricePerKg}/kg
              </p>
              <p className="text-[10px] font-medium text-slate-400">
                Farmer asking price
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-[#F8FAFC] p-3 text-xs">
            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase">
                Est. Quantity
              </span>
              <p className="font-bold text-[#0B2545] tabular-nums">
                {listing.estQuantityKg.toLocaleString("en-IN")} kg
              </p>
            </div>
            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase">
                Est. Count
              </span>
              <p className="font-bold text-[#0B2545] tabular-nums">
                {listing.estCountPerKg}/kg ({listing.avgWeightG} g)
              </p>
            </div>
            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase">
                Harvest Date
              </span>
              <p className="flex items-center gap-1 font-bold text-[#0B2545]">
                <Calendar className="h-3 w-3 text-[#0891B2]" />
                {listing.harvestDateLabel}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase">
                Species
              </span>
              <p className="flex items-center gap-1 font-bold text-[#0F766E]">
                <Waves className="h-3 w-3" />
                Vannamei
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Link
            href={`/buyer/marketplace/${listing.id}`}
            className="flex-1 rounded-full bg-[#0891B2] py-2.5 text-center text-xs font-bold text-white shadow-2xs transition hover:bg-[#0B2545]"
          >
            View Harvest Details
          </Link>

          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(listing.id)}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-3 py-2.5 text-xs font-bold transition cursor-pointer",
                selectedForCompare
                  ? "border-[#0B2545] bg-[#0B2545] text-white"
                  : "border-slate-200 bg-white text-[#0B2545] hover:border-[#0891B2]"
              )}
              title="Add to landed cost comparison"
            >
              <Scale className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
