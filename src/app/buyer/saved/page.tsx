"use client";

import React from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { HarvestCard } from "@/components/buyer/marketplace/HarvestCard";

export default function BuyerSavedHarvestsPage() {
  const { listings, workspace } = useBuyerPortal();
  const saved = listings.filter((l) => workspace.savedListingIds.includes(l.id));

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Saved Harvests
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Bookmarked farm listings ready for price comparison or purchase offers.
          </p>
        </div>

        <Link
          href="/buyer/marketplace"
          className="rounded-full bg-[#0891B2] px-5 py-2 text-xs font-bold text-white hover:bg-[#0B2545]"
        >
          Explore More Harvests
        </Link>
      </div>

      {saved.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-[#0891B2]" />
          <p className="mt-3 font-heading text-base font-bold text-[#0B2545]">
            No Saved Harvests Yet
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Bookmark harvests from the Marketplace to track them here.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {saved.map((lot) => (
            <HarvestCard key={lot.id} listing={lot} />
          ))}
        </div>
      )}
    </div>
  );
}
