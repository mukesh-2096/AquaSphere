"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Filter, Scale, Search, X } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { HarvestCard } from "@/components/buyer/marketplace/HarvestCard";

export default function BuyerMarketplacePage() {
  const { listings, searchQuery, setSearchQuery } = useBuyerPortal();

  const [locationFilter, setLocationFilter] = useState("All");
  const [countFilter, setCountFilter] = useState("All");
  const [minQty, setMinQty] = useState(0);
  const [maxPrice, setMaxPrice] = useState(600);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= 2
          ? [prev[1], id]
          : [...prev, id]
    );
  };

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listings.filter((lot) => {
      if (
        locationFilter !== "All" &&
        !lot.district.toLowerCase().includes(locationFilter.toLowerCase())
      ) {
        return false;
      }
      if (countFilter !== "All" && lot.estCountPerKg !== Number(countFilter)) {
        return false;
      }
      if (lot.estQuantityKg < minQty) return false;
      if (lot.expectedPricePerKg > maxPrice) return false;
      if (verifiedOnly && !lot.traceability.labReportUploaded) return false;
      if (
        q &&
        !lot.farmName.toLowerCase().includes(q) &&
        !lot.district.toLowerCase().includes(q) &&
        !`${lot.estCountPerKg}`.includes(q) &&
        !`${lot.estQuantityKg}`.includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [
    listings,
    locationFilter,
    countFilter,
    minQty,
    maxPrice,
    verifiedOnly,
    searchQuery,
  ]);

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Find Your Next Harvest
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Discover verified Vannamei shrimp harvests by district, count/kg, harvest date, and asking price.
          </p>
        </div>

        <Link
          href="/buyer/requirements/new"
          className="rounded-full bg-[#0B2545] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0891B2]"
        >
          + Publish Buying Requirement
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search farm, district or count..."
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 pr-3 pl-10 text-xs font-medium text-[#0B2545] outline-none focus:border-[#0891B2] focus:bg-white"
            />
          </div>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            aria-label="Filter by location"
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0B2545] outline-none"
          >
            <option value="All">All Locations</option>
            <option value="Bapatla">Bapatla</option>
            <option value="Nellore">Nellore</option>
            <option value="West Godavari">West Godavari</option>
            <option value="Krishna">Krishna</option>
            <option value="Prakasam">Prakasam</option>
          </select>

          <select
            value={countFilter}
            onChange={(e) => setCountFilter(e.target.value)}
            aria-label="Filter by shrimp count"
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0B2545] outline-none"
          >
            <option value="All">All Counts (/kg)</option>
            <option value="40">40 count/kg</option>
            <option value="50">50 count/kg</option>
            <option value="60">60 count/kg</option>
          </select>

          <select
            value={minQty}
            onChange={(e) => setMinQty(Number(e.target.value))}
            aria-label="Filter by minimum quantity"
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0B2545] outline-none"
          >
            <option value={0}>Any Quantity</option>
            <option value={1500}>1,500+ kg</option>
            <option value={3000}>3,000+ kg</option>
            <option value={5000}>5,000+ kg</option>
          </select>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0B2545] cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="accent-[#0891B2]"
              />
              Lab report
            </label>
            <button
              type="button"
              onClick={() => {
                setLocationFilter("All");
                setCountFilter("All");
                setMinQty(0);
                setMaxPrice(600);
                setVerifiedOnly(false);
                setSearchQuery("");
              }}
              className="text-[11px] font-bold text-[#0891B2] hover:underline cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span className="flex items-center gap-1.5 font-semibold">
          <Filter className="h-3.5 w-3.5 text-[#0891B2]" />
          Showing {results.length} matching Vannamei harvests
        </span>
        {compareIds.length > 0 && (
          <div className="flex items-center gap-2 rounded-full bg-[#0B2545] px-4 py-1.5 text-white">
            <Scale className="h-3.5 w-3.5 text-[#67E8F9]" />
            <span>{compareIds.length}/2 selected for comparison</span>
            <Link
              href={`/buyer/compare?ids=${compareIds.join(",")}`}
              className="rounded-full bg-[#0891B2] px-2.5 py-0.5 text-[11px] font-bold hover:bg-[#0E7490]"
            >
              Compare Now →
            </Link>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-white/70 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Grid */}
      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="font-heading text-base font-bold text-[#0B2545]">
            No harvests match these filters
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try broadening your district or count range, or publish a custom buying requirement.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((lot) => (
            <HarvestCard
              key={lot.id}
              listing={lot}
              selectedForCompare={compareIds.includes(lot.id)}
              onToggleCompare={toggleCompare}
            />
          ))}
        </div>
      )}
    </div>
  );
}
