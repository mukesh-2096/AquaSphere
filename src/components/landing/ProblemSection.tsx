"use client";

import React, { useState } from "react";
import { ArrowRight, BookOpen, Calculator, LineChart, Scale } from "lucide-react";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/ui/LanguageContext";
import { cn } from "@/lib/utils";

const PROBLEMS = [
  {
    num: "01",
    icon: BookOpen,
    title: "Scattered Farm Records",
    description:
      "Daily feed, water quality and expenses recorded across notebooks and spreadsheets.",
    replaces: "Paper notebooks & WhatsApp",
    outcome: "Unified digital pond ledger",
  },
  {
    num: "02",
    icon: Calculator,
    title: "Unclear Production Costs",
    description:
      "Difficulty understanding the actual cost of producing each kilogram of shrimp.",
    replaces: "Post-harvest guesswork",
    outcome: "Live cost/kg per crop cycle",
  },
  {
    num: "03",
    icon: LineChart,
    title: "Uncertain Market Prices",
    description:
      "Limited visibility into available buyer offers and their complete deal terms.",
    replaces: "Isolated phone-call quotes",
    outcome: "Transparent competing bids",
  },
  {
    num: "04",
    icon: Scale,
    title: "Complicated Selling Process",
    description:
      "Difficulty comparing deductions, transport charges and payment conditions.",
    replaces: "Misleading headline rates",
    outcome: "True net realization comparison",
  },
];

export function ProblemSection() {
  const { copy, isTelugu } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeUp className="grid gap-6 border-b border-slate-200/80 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-[0.16em] text-[#0891B2] uppercase">
              The Challenge Today
            </span>
            <h2
              className={cn(
                "mt-3 font-heading text-[30px] leading-[1.12] font-extrabold tracking-tight text-[#0B2545] sm:text-[44px]",
                isTelugu && "font-telugu"
              )}
            >
              {copy.problem.heading}
            </h2>
          </div>
          <p
            className={cn(
              "text-base leading-relaxed text-slate-600 lg:col-span-5 lg:text-lg",
              isTelugu && "font-telugu"
            )}
          >
            {copy.problem.subheading}
          </p>
        </FadeUp>

        {/* Interactive Hairline Pillars: Hover/Tap to Compare Today vs AquaSphere */}
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activeIdx === idx;
            return (
              <FadeUp key={item.title} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={cn(
                    "group w-full border-t-2 pt-6 text-left transition-colors cursor-pointer",
                    isSelected ? "border-[#0891B2]" : "border-slate-200 hover:border-[#0891B2]/60"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                        isSelected
                          ? "bg-[#0891B2] text-white"
                          : "bg-[#ECFEFF] text-[#0891B2]"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={cn(
                        "font-heading text-xs font-extrabold tracking-widest transition-colors",
                        isSelected ? "text-[#0891B2]" : "text-slate-300"
                      )}
                    >
                      {item.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B2545]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  {/* Micro Transition Line: Replaces -> Outcome */}
                  <div className="mt-5 border-t border-slate-100 pt-3.5 text-xs">
                    <span className="block text-slate-400 line-through">{item.replaces}</span>
                    <span className="mt-1 inline-flex items-center gap-1 font-bold text-[#0F766E]">
                      <span>{item.outcome}</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              </FadeUp>
            );
          })}
        </div>

        {/* Clean Open Closing Statement Strip */}
        <FadeUp delay={0.18}>
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-y border-[#0891B2]/20 bg-[#ECFEFF]/60 px-6 py-7 sm:flex-row sm:items-center sm:px-8">
            <p
              className={cn(
                "font-heading text-lg font-bold text-[#0B2545] sm:text-xl",
                isTelugu && "font-telugu"
              )}
            >
              {copy.problem.closing}
            </p>
            <a
              href="#features"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0891B2] transition hover:text-[#0B2545]"
            >
              <span>Explore features</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
