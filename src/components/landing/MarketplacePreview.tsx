"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, X } from "lucide-react";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/ui/LanguageContext";
import { cn } from "@/lib/utils";

interface SampleListing {
  id: string;
  status: "Upcoming harvest" | "Ready for harvest";
  species: string;
  location: string;
  quantity: string;
  count: string;
  price: string;
  estTotal: string;
  image: string;
  doc: string;
  waterSummary: string;
  paymentTerms: string;
}

const SAMPLE_LISTINGS: SampleListing[] = [
  {
    id: "bhimavaram-lot",
    status: "Upcoming harvest",
    species: "Vannamei Shrimp",
    location: "Bhimavaram, Andhra Pradesh",
    quantity: "1,500 kg",
    count: "40/kg",
    price: "₹425/kg",
    estTotal: "₹6,37,500",
    image: "/images/harvest-bhimavaram.jpeg",
    doc: "86 Days of Culture (DOC)",
    waterSummary: "Salinity 16 ppt • DO 5.4 mg/L • pH 7.9",
    paymentTerms: "Pond-bund weighment • 48-hr NEFT/RTGS preferred",
  },
  {
    id: "nellore-lot",
    status: "Ready for harvest",
    species: "Vannamei Shrimp",
    location: "Nellore, Andhra Pradesh",
    quantity: "2,000 kg",
    count: "50/kg",
    price: "₹390/kg",
    estTotal: "₹7,80,000",
    image: "/images/harvest-nellore.jpg",
    doc: "74 Days of Culture (DOC)",
    waterSummary: "Salinity 18 ppt • DO 5.1 mg/L • pH 8.0",
    paymentTerms: "Farm-gate buyer pickup • Immediate settlement",
  },
];

export function MarketplacePreview() {
  const { copy, isTelugu } = useLanguage();
  const [filter, setFilter] = useState<"all" | "Upcoming harvest" | "Ready for harvest">("all");
  const [selectedLot, setSelectedLot] = useState<SampleListing | null>(null);

  const visibleLots = useMemo(() => {
    if (filter === "all") return SAMPLE_LISTINGS;
    return SAMPLE_LISTINGS.filter((lot) => lot.status === filter);
  }, [filter]);

  return (
    <section id="marketplace" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] text-[#0891B2] uppercase">
              Direct Harvest Discovery
            </span>
            <h2
              className={cn(
                "mt-2 font-heading text-[30px] leading-[1.12] font-extrabold tracking-tight text-[#0B2545] sm:text-[44px]",
                isTelugu && "font-telugu"
              )}
            >
              {copy.marketplace.heading}
            </h2>
            <p
              className={cn(
                "mt-3 text-base leading-relaxed text-slate-600 sm:text-lg",
                isTelugu && "font-telugu"
              )}
            >
              {copy.marketplace.subheading}
            </p>
          </div>

          <Link
            href="/marketplace"
            className={cn(
              "inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#0B2545] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0891B2] sm:w-auto",
              isTelugu && "font-telugu"
            )}
          >
            <span>{copy.marketplace.viewAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeUp>

        {/* Quick Status Filter Chips */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Sample Lots" },
                { id: "Upcoming harvest", label: "Upcoming Harvest" },
                { id: "Ready for harvest", label: "Ready for Harvest" },
              ] as const
            ).map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilter(chip.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-bold transition cursor-pointer",
                  filter === chip.id
                    ? "border-[#0891B2] bg-[#ECFEFF] text-[#0891B2]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <p
            className={cn(
              "text-xs text-slate-500",
              isTelugu && "font-telugu"
            )}
          >
            {copy.marketplace.footnote}
          </p>
        </div>

        {/* Open Photography-First Listing Grid */}
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {visibleLots.map((lot, idx) => (
            <FadeUp key={lot.id} delay={idx * 0.08}>
              <article className="group">
                <div className="relative h-64 w-full overflow-hidden rounded-[22px] bg-[#0B2545]">
                  <Image
                    src={lot.image}
                    alt={`${lot.species} harvest in ${lot.location}`}
                    width={720}
                    height={440}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    className={cn(
                      "absolute top-4 left-4 rounded-full px-3.5 py-1 text-xs font-bold shadow-sm",
                      lot.status === "Ready for harvest"
                        ? "bg-[#0F766E] text-white"
                        : "bg-white text-[#0B2545]"
                    )}
                  >
                    {lot.status}
                  </span>
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#0B2545]/80 px-3 py-1 text-[11px] font-semibold text-[#ECFEFF] backdrop-blur-xs">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#2DD4BF]" />
                    <span>{lot.doc}</span>
                  </span>
                </div>

                <div className="pt-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-[#0B2545]">
                        {lot.species}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                        <MapPin className="h-4 w-4 text-[#0891B2]" />
                        <span>{lot.location}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-heading text-2xl font-extrabold text-[#0F766E] tabular-nums">
                        {lot.price}
                      </p>
                      <p className="text-[11px] font-medium text-slate-400 tabular-nums">
                        Est. value {lot.estTotal}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-y border-slate-200/80 py-4">
                    <div className="flex items-center gap-8">
                      <div>
                        <p className="text-xs font-medium text-slate-500">Quantity</p>
                        <p className="mt-0.5 font-heading text-base font-bold text-[#0B2545] tabular-nums">
                          {lot.quantity}
                        </p>
                      </div>
                      <div className="border-l border-slate-200 pl-8">
                        <p className="text-xs font-medium text-slate-500">Count</p>
                        <p className="mt-0.5 font-heading text-base font-bold text-[#0B2545] tabular-nums">
                          {lot.count}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedLot(lot)}
                      className="rounded-full border border-slate-300 px-5 py-2 text-xs font-bold text-[#0B2545] transition hover:border-[#0891B2] hover:bg-[#ECFEFF] cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Listing Detail Modal */}
      {selectedLot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lot-modal-title"
        >
          <div className="w-full max-w-lg rounded-[24px] bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-bold text-[#0891B2]">
                  {selectedLot.status} (Sample)
                </span>
                <h3
                  id="lot-modal-title"
                  className="mt-2 font-heading text-2xl font-extrabold text-[#0B2545]"
                >
                  {selectedLot.species} — {selectedLot.count}
                </h3>
                <p className="text-sm text-slate-500">{selectedLot.location}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLot(null)}
                className="rounded-full border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Close listing details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Available Quantity</span>
                <span className="font-bold text-[#0B2545]">{selectedLot.quantity}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Expected Price</span>
                <span className="font-bold text-[#0F766E]">
                  {selectedLot.price} ({selectedLot.estTotal})
                </span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Crop Age</span>
                <span className="font-semibold text-[#0B2545]">{selectedLot.doc}</span>
              </div>
              <div className="py-3">
                <span className="block text-xs text-slate-500">Pond Telemetry Summary</span>
                <span className="font-medium text-[#0B2545]">{selectedLot.waterSummary}</span>
              </div>
              <div className="py-3">
                <span className="block text-xs text-slate-500">Preferred Logistics & Terms</span>
                <span className="font-medium text-[#0B2545]">{selectedLot.paymentTerms}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/register?role=buyer"
                className="flex-1 rounded-full bg-[#0B2545] py-3 text-center text-sm font-semibold text-white hover:bg-[#0891B2]"
              >
                Join as Buyer to Submit Offer
              </Link>
              <button
                type="button"
                onClick={() => setSelectedLot(null)}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
