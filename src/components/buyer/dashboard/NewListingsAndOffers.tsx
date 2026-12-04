"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  MapPin,
  Sprout,
} from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import type { OfferStatus } from "@/models/buyer";
import { cn } from "@/lib/utils";

function offerStatusPill(status: OfferStatus): string {
  if (status === "Accepted") return "bg-emerald-50 text-[#16A34A]";
  if (status === "Countered") return "bg-sky-50 text-[#0284C7]";
  if (status === "Pending") return "bg-amber-50 text-amber-700";
  if (status === "Rejected") return "bg-rose-50 text-rose-600";
  return "bg-slate-100 text-slate-600";
}

export function NewListingsAndOffers() {
  const { filteredListings, workspace } = useBuyerPortal();
  const topListings = filteredListings.slice(0, 3);
  const recentOffers = workspace.offers.slice(0, 3);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left: New Listings from Farmers */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-7">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
            New Listings from Farmers
          </h3>
          <Link
            href="/buyer/marketplace"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0891B2] hover:underline"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {topListings.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-[#F8FAFC] p-6 text-center text-xs text-slate-500">
            No harvest listings match your current search or location filter.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {topListings.map((lot) => (
              <div
                key={lot.id}
                className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3.5 min-w-[200px] flex-1">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                    <Image
                      src={lot.imageUrl}
                      alt={`${lot.farmName} shrimp harvest`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate font-heading text-sm font-extrabold text-[#0B2545]">
                        Vannamei ({lot.pondLabel})
                      </p>
                      {lot.verified && (
                        <BadgeCheck className="h-4 w-4 shrink-0 text-[#0891B2]" />
                      )}
                    </div>
                    <p className="truncate text-xs text-slate-600">
                      Farmer: {lot.farmName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                      <MapPin className="h-3 w-3 text-[#0891B2]" />
                      {lot.district}, AP
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 text-xs">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">Size</p>
                    <p className="font-bold text-[#0B2545] tabular-nums">
                      {lot.estCountPerKg} count/kg
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">
                      Quantity
                    </p>
                    <p className="font-bold text-[#0B2545] tabular-nums">
                      {lot.estQuantityKg.toLocaleString("en-IN")} kg
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">Price</p>
                    <p className="font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
                      ₹{lot.expectedPricePerKg}/kg
                    </p>
                  </div>

                  <Link
                    href={`/buyer/marketplace/${lot.id}`}
                    className="rounded-xl border border-[#0891B2]/35 bg-[#ECFEFF]/70 px-3.5 py-2 text-xs font-bold text-[#0891B2] transition hover:bg-[#0891B2] hover:text-white"
                  >
                    View &amp; Offer
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right: My Recent Offers */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
            My Recent Offers
          </h3>
          <Link
            href="/buyer/offers"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0891B2] hover:underline"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {recentOffers.map((offer) => (
            <Link
              key={offer.id}
              href={`/buyer/offers/${offer.id}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5 transition hover:border-[#0891B2]/40 hover:bg-white"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#0F766E]">
                  <Sprout className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[#0B2545]">
                    {offer.farmName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                    {offer.quantityKg.toLocaleString("en-IN")} kg ·{" "}
                    {offer.countPerKg} count/kg
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                    offerStatusPill(offer.status)
                  )}
                >
                  {offer.status}
                </span>
                <span className="font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
                  ₹{offer.offeredPricePerKg}/kg
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
