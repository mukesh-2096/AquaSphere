"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

type FaqCategory = "all" | "farmers" | "marketplace";

const FAQ_ITEMS: { q: string; a: string; category: "farmers" | "marketplace" }[] = [
  {
    q: "What is AquaSphere?",
    a: "AquaSphere is a digital platform for Vannamei shrimp farm management, crop economics, harvest planning and buyer connections.",
    category: "farmers",
  },
  {
    q: "Who can use AquaSphere?",
    a: "AquaSphere is built for Vannamei shrimp farmers managing one or more ponds, as well as verified seafood buyers and processors looking to discover upcoming harvests and submit structured offers.",
    category: "farmers",
  },
  {
    q: "Do I need IoT sensors?",
    a: "No. You do not need IoT sensors to get started. Farmers can record daily feed, water-quality readings (such as DO, pH, salinity, ammonia, temperature, alkalinity, and transparency), and crop expenses manually in seconds.",
    category: "farmers",
  },
  {
    q: "Can I manage multiple ponds?",
    a: "Yes. You can create your farm profile, add multiple ponds, and track each Vannamei crop cycle independently with its own expenses, growth logs, and profitability.",
    category: "farmers",
  },
  {
    q: "Does AquaSphere guarantee profits?",
    a: "No platform can guarantee farm profits. AquaSphere helps farmers make more informed decisions by turning daily records into clear cost-per-kg metrics, harvest simulations, and transparent buyer offer comparisons.",
    category: "marketplace",
  },
  {
    q: "Can I use AquaSphere in Telugu?",
    a: "Yes. AquaSphere supports both English and Telugu so farmers can comfortably log daily farm activities, review crop costs, and compare buyer offers in their preferred language.",
    category: "farmers",
  },
  {
    q: "Can I sell shrimp directly to buyers?",
    a: "Yes. Farmers can publish upcoming harvest quantities, receive competing offers from buyers, compare estimated net proceeds after deductions and transport, and finalize deals directly.",
    category: "marketplace",
  },
];

export function FAQ() {
  const [category, setCategory] = useState<FaqCategory>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const visibleFaqs = useMemo(() => {
    if (category === "all") return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center">
          <span className="text-xs font-bold tracking-[0.16em] text-[#0891B2] uppercase">
            Questions & Answers
          </span>
          <h2 className="mt-2 font-heading text-[30px] leading-tight font-extrabold tracking-tight text-[#0B2545] sm:text-[42px]">
            Frequently asked questions
          </h2>

          {/* Filter Pills */}
          <div className="mt-6 inline-flex flex-wrap justify-center gap-2">
            {(
              [
                { id: "all", label: "All Questions" },
                { id: "farmers", label: "Farmers & Ponds" },
                { id: "marketplace", label: "Selling & Buyers" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id);
                  setOpenIndex(0);
                }}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-bold transition cursor-pointer",
                  category === tab.id
                    ? "border-[#0891B2] bg-[#ECFEFF] text-[#0891B2]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Clean Hairline Editorial Accordion */}
        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {visibleFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0891B2] sm:py-6 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base font-bold text-[#0B2545] sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-[#0891B2] transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
