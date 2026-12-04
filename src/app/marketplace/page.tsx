"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Search } from "lucide-react";

const LISTINGS = [
  {
    id: "1",
    status: "Upcoming harvest",
    species: "Vannamei Shrimp",
    location: "Bhimavaram, Andhra Pradesh",
    region: "West Godavari",
    quantity: "1,500 kg",
    count: "40/kg",
    price: "₹425/kg",
    image: "/images/harvest-bhimavaram.jpeg",
  },
  {
    id: "2",
    status: "Ready for harvest",
    species: "Vannamei Shrimp",
    location: "Nellore, Andhra Pradesh",
    region: "Nellore",
    quantity: "2,000 kg",
    count: "50/kg",
    price: "₹390/kg",
    image: "/images/harvest-nellore.jpg",
  },
  {
    id: "3",
    status: "Upcoming harvest",
    species: "Vannamei Shrimp",
    location: "Amalapuram, Andhra Pradesh",
    region: "East Godavari",
    quantity: "2,400 kg",
    count: "30/kg",
    price: "₹465/kg",
    image: "/images/shrimp-marketplace.webp",
  },
];

export default function MarketplacePage() {
  const [regionFilter, setRegionFilter] = useState("All");
  const [countFilter, setCountFilter] = useState("All");

  const filtered = useMemo(() => {
    return LISTINGS.filter((item) => {
      const regionOk = regionFilter === "All" || item.region === regionFilter;
      const countOk = countFilter === "All" || item.count === countFilter;
      return regionOk && countOk;
    });
  }, [regionFilter, countFilter]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B2545]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0891B2] hover:underline">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to AquaSphere Home</span>
          </Link>
          <Link
            href="/register?role=buyer"
            className="rounded-full bg-[#0B2545] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0891B2]"
          >
            Join as Buyer
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-bold text-[#0891B2] uppercase">
            Public Marketplace Preview
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            Upcoming & Ready Vannamei Harvests
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Filter sample shrimp lots by region and count size. Sample listings for demonstration,
            not actual available harvests.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
            <Search className="h-4 w-4 text-[#0891B2]" />
            <span>Filter Lots:</span>
          </div>

          <select
            aria-label="Filter by region"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0B2545]"
          >
            <option value="All">All Regions (AP)</option>
            <option value="West Godavari">West Godavari</option>
            <option value="Nellore">Nellore</option>
            <option value="East Godavari">East Godavari</option>
          </select>

          <select
            aria-label="Filter by shrimp count"
            value={countFilter}
            onChange={(e) => setCountFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0B2545]"
          >
            <option value="All">All Counts</option>
            <option value="30/kg">30/kg</option>
            <option value="40/kg">40/kg</option>
            <option value="50/kg">50/kg</option>
          </select>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {filtered.map((lot) => (
            <div
              key={lot.id}
              className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={lot.image}
                  alt={lot.location}
                  width={720}
                  height={440}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0B2545] shadow-xs">
                  {lot.status}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-heading text-lg font-bold">{lot.species}</h2>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#0891B2]" />
                      <span>{lot.location}</span>
                    </p>
                  </div>
                  <p className="font-heading text-xl font-extrabold text-[#0F766E] tabular-nums">
                    {lot.price}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-[#F8FAFC] p-3 text-xs">
                  <div>
                    <span className="text-slate-500">Quantity</span>
                    <p className="font-bold text-[#0B2545]">{lot.quantity}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Count</span>
                    <p className="font-bold text-[#0B2545]">{lot.count}</p>
                  </div>
                </div>

                <Link
                  href="/register?role=buyer"
                  className="mt-4 block w-full rounded-full bg-[#0B2545] py-2.5 text-center text-xs font-semibold text-white hover:bg-[#0891B2]"
                >
                  Submit Buyer Offer
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
