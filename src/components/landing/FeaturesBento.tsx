"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, BarChart3, Check, Layers, SlidersHorizontal, Store } from "lucide-react";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/ui/LanguageContext";
import { cn } from "@/lib/utils";

const POND_SNAPSHOTS = {
  pond1: {
    label: "Pond #01",
    doc: "DOC 84",
    doVal: "5.4 mg/L",
    phVal: "7.9",
    salinity: "16 ppt",
  },
  pond2: {
    label: "Pond #02",
    doc: "DOC 62",
    doVal: "5.8 mg/L",
    phVal: "8.1",
    salinity: "18 ppt",
  },
};

export function FeaturesBento() {
  const { copy, isTelugu } = useLanguage();
  const [selectedPond, setSelectedPond] = useState<"pond1" | "pond2">("pond1");
  const pond = POND_SNAPSHOTS[selectedPond];

  return (
    <section id="features" className="bg-[#F8FAFC] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] text-[#0891B2] uppercase">
              Platform Capabilities
            </span>
            <h2
              className={cn(
                "mt-2 font-heading text-[30px] leading-[1.12] font-extrabold tracking-tight text-[#0B2545] sm:text-[44px]",
                isTelugu && "font-telugu"
              )}
            >
              {copy.features.heading}
            </h2>
          </div>
          <p
            className={cn(
              "text-xs font-medium text-slate-500",
              isTelugu && "font-telugu"
            )}
          >
            {copy.features.footnote}
          </p>
        </FadeUp>

        {/* Clean Borderless Bento Grid with Interactive Live Previews */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Smart Farm Management with Interactive Pond Switcher */}
          <FadeUp className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[24px] bg-white p-7 shadow-sm sm:p-9">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-[#0B2545]">
                    Smart Farm Management
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                    Manage farms, ponds, crop cycles, water quality, feeding and daily activities
                    in one place.
                  </p>
                </div>

                {/* Interactive Pond Pill Toggle */}
                <div className="inline-flex shrink-0 rounded-full bg-slate-100 p-1">
                  {(["pond1", "pond2"] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedPond(key)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer",
                        selectedPond === key
                          ? "bg-[#0B2545] text-white shadow-xs"
                          : "text-slate-600 hover:text-[#0B2545]"
                      )}
                    >
                      {POND_SNAPSHOTS[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pond Visual + Live Telemetry Strip */}
              <div className="relative mt-6 overflow-hidden rounded-2xl">
                <Image
                  src="/images/farm-management.webp"
                  alt="Aquaculture pond layout and telemetry view"
                  width={800}
                  height={420}
                  className="h-52 w-full object-cover sm:h-60"
                />
                <div className="grid grid-cols-4 gap-2 bg-[#0B2545]/90 px-4 py-3 text-white backdrop-blur-xs">
                  <div>
                    <span className="block text-[10px] text-slate-300 uppercase">Age</span>
                    <span className="font-heading text-xs font-bold text-[#67E8F9] sm:text-sm">
                      {pond.doc}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-300 uppercase">DO</span>
                    <span className="font-heading text-xs font-bold tabular-nums sm:text-sm">
                      {pond.doVal}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-300 uppercase">pH</span>
                    <span className="font-heading text-xs font-bold tabular-nums sm:text-sm">
                      {pond.phVal}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-300 uppercase">Salinity</span>
                    <span className="font-heading text-xs font-bold tabular-nums sm:text-sm">
                      {pond.salinity}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Crop Intelligence */}
          <FadeUp delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#0B2545] p-7 text-white shadow-sm sm:p-9">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#67E8F9]">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-2xl font-bold">Crop Intelligence</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Understand the economics of every crop.
                </p>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="text-xs font-semibold tracking-wider text-[#ECFEFF]/75 uppercase">
                  Estimated production cost
                </p>
                <p className="mt-2 font-heading text-4xl font-extrabold text-[#ECFEFF] tabular-nums sm:text-5xl">
                  ₹296.67<span className="text-xl font-semibold text-slate-300">/kg</span>
                </p>

                {/* Visual Cost Share Bar */}
                <div className="mt-5 flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full bg-[#2DD4BF]" style={{ width: "58%" }} />
                  <div className="h-full bg-[#38BDF8]" style={{ width: "16%" }} />
                  <div className="h-full bg-[#FDE68A]" style={{ width: "26%" }} />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4 text-xs text-slate-300">
                  <div>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
                      Feed
                    </span>
                    <span className="mt-0.5 block font-heading text-sm font-bold text-white">
                      58%
                    </span>
                  </div>
                  <div>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                      Power
                    </span>
                    <span className="mt-0.5 block font-heading text-sm font-bold text-white">
                      16%
                    </span>
                  </div>
                  <div>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-2 w-2 rounded-full bg-[#FDE68A]" />
                      Seed & Care
                    </span>
                    <span className="mt-0.5 block font-heading text-sm font-bold text-white">
                      26%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Shrimp Marketplace */}
          <FadeUp delay={0.12} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[24px] bg-white p-7 shadow-sm">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0F766E]">
                  <Store className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#0B2545]">
                  Shrimp Marketplace
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Connect farmers directly with buyers.
                </p>
              </div>
              <div className="mt-5 overflow-hidden rounded-2xl">
                <Image
                  src="/images/shrimp-marketplace.webp"
                  alt="Fresh harvested Vannamei shrimp ready for direct trading"
                  width={720}
                  height={420}
                  className="h-44 w-full object-cover"
                />
              </div>
            </div>
          </FadeUp>

          {/* Buyer Offer Comparison */}
          <FadeUp delay={0.16} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-white p-7 shadow-sm">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#0891B2] uppercase">
                  Net Realization
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#0B2545]">
                  Buyer Offer Comparison
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Compare actual net earnings, not just quoted prices.
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex items-center justify-between rounded-2xl bg-[#F8FAFC] px-4 py-3.5">
                  <div>
                    <p className="text-sm font-bold text-[#0B2545]">Buyer A</p>
                    <p className="text-xs text-slate-500">Quoted ₹430/kg • -₹18,500 cuts</p>
                  </div>
                  <p className="font-heading text-base font-extrabold text-slate-600 tabular-nums">
                    ₹6,26,500
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-[#ECFEFF] px-4 py-3.5 ring-1 ring-[#0F766E]/25">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-bold text-[#0B2545]">Buyer B</p>
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#0F766E] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#0F766E]">
                      +₹2,500 higher net proceeds
                    </p>
                  </div>
                  <p className="font-heading text-base font-extrabold text-[#0F766E] tabular-nums">
                    ₹6,29,000
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Harvest Simulator */}
          <FadeUp delay={0.2} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-gradient-to-br from-[#ECFEFF] via-white to-[#ECFEFF]/60 p-7 shadow-sm">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0891B2] text-white">
                  <SlidersHorizontal className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#0B2545]">
                  Harvest Simulator
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Explore different harvest quantities, prices and expenses before making a
                  decision.
                </p>
              </div>

              <div className="mt-6 border-t border-[#0891B2]/20 pt-5">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  Projected crop profit
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <p className="font-heading text-3xl font-extrabold text-[#0F766E] tabular-nums">
                    ₹1,84,000
                  </p>
                  <a
                    href="#simulator"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0891B2] hover:underline"
                  >
                    <span>Try simulator</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
