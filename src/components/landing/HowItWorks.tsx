"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageContext";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    step: "STEP 01",
    num: "01",
    title: "Register your farm",
    description: "Create your farm and add your shrimp ponds.",
    input: "Farm location, pond count & area",
    output: "Structured farm & pond workspace ready in 60s",
  },
  {
    step: "STEP 02",
    num: "02",
    title: "Start your crop",
    description: "Enter stocking details and start tracking your Vannamei crop.",
    input: "Stocking date, PL seed source & density",
    output: "Active crop cycle ledger with live DOC counter",
  },
  {
    step: "STEP 03",
    num: "03",
    title: "Track daily activities",
    description: "Record feed, water quality, growth and expenses.",
    input: "Feed bags, DO/pH/salinity & input bills",
    output: "Early water alerts & cumulative crop spend",
  },
  {
    step: "STEP 04",
    num: "04",
    title: "Understand your crop",
    description: "Calculate production costs, biomass and projected profitability.",
    input: "Sampling weights & survival estimate",
    output: "Live cost/kg & break-even selling price",
  },
  {
    step: "STEP 05",
    num: "05",
    title: "List your harvest",
    description: "Publish available shrimp quantities to potential buyers.",
    input: "Expected harvest tonnage, count & date",
    output: "Verified harvest lot visible to shrimp buyers",
  },
  {
    step: "STEP 06",
    num: "06",
    title: "Compare and sell",
    description: "Evaluate offers and choose the deal that works best for you.",
    input: "Competing buyer prices, cuts & transport terms",
    output: "Highest net proceeds & actual crop profit recorded",
  },
];

export function HowItWorks() {
  const { copy, isTelugu } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const current = STEPS[activeStep];

  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] text-[#0891B2] uppercase">
              How AquaSphere Works
            </span>
            <h2
              className={cn(
                "mt-2 font-heading text-[30px] leading-[1.12] font-extrabold tracking-tight text-[#0B2545] sm:text-[44px]",
                isTelugu && "font-telugu"
              )}
            >
              {copy.howItWorks.heading}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
              disabled={activeStep === 0}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#0B2545] transition hover:border-[#0891B2] disabled:opacity-35 cursor-pointer disabled:cursor-default"
              aria-label="Previous step"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveStep((s) => Math.min(STEPS.length - 1, s + 1))}
              disabled={activeStep === STEPS.length - 1}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#0B2545] transition hover:border-[#0891B2] disabled:opacity-35 cursor-pointer disabled:cursor-default"
              aria-label="Next step"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Progressive Timeline Track */}
        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute top-4 right-0 left-0 hidden h-[2px] bg-slate-200 lg:block"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#0891B2] transition-all duration-300"
              style={{ width: `${(activeStep / (STEPS.length - 1)) * 100}%` }}
            />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {STEPS.map((item, idx) => {
              const isSelected = idx === activeStep;
              const isCompleted = idx <= activeStep;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group relative pt-1 text-left lg:pt-11 cursor-pointer"
                >
                  <div className="mb-3 flex items-center gap-3 lg:mb-0">
                    <span
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full border-2 border-white font-heading text-xs font-extrabold shadow-sm transition-colors lg:absolute lg:top-0 lg:left-0",
                        isSelected
                          ? "bg-[#0B2545] text-white ring-4 ring-[#0891B2]/20"
                          : isCompleted
                            ? "bg-[#0891B2] text-white"
                            : "bg-slate-200 text-slate-600 group-hover:bg-[#0891B2]/70 group-hover:text-white"
                      )}
                    >
                      {item.num}
                    </span>
                    <span className="text-[11px] font-bold tracking-wider text-[#0891B2] uppercase lg:hidden">
                      {item.step}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "hidden text-[11px] font-bold tracking-wider uppercase lg:block",
                      isSelected ? "text-[#0891B2]" : "text-slate-400"
                    )}
                  >
                    {item.step}
                  </span>
                  <h3
                    className={cn(
                      "mt-1 font-heading text-base font-bold transition-colors",
                      isSelected ? "text-[#0B2545]" : "text-slate-700 group-hover:text-[#0B2545]"
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Live Step Detail Strip */}
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-12 grid gap-6 border-y border-slate-200/80 bg-[#F8FAFC] px-6 py-6 sm:grid-cols-3 sm:items-center sm:px-8"
        >
          <div>
            <span className="text-xs font-bold tracking-wider text-[#0891B2] uppercase">
              {current.step}
            </span>
            <p className="mt-1 font-heading text-lg font-extrabold text-[#0B2545]">
              {current.title}
            </p>
          </div>
          <div className="border-slate-200 sm:border-l sm:pl-6">
            <span className="block text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              What you enter
            </span>
            <p className="mt-1 text-sm font-medium text-slate-700">{current.input}</p>
          </div>
          <div className="border-slate-200 sm:border-l sm:pl-6">
            <span className="block text-[11px] font-bold tracking-wider text-[#0F766E] uppercase">
              What AquaSphere gives you
            </span>
            <p className="mt-1 text-sm font-semibold text-[#0B2545]">{current.output}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
