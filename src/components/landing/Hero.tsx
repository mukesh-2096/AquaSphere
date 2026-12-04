"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageContext";
import { cn } from "@/lib/utils";

export function Hero() {
  const { copy, isTelugu } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0B2545] pt-28 pb-16 text-white sm:pt-32 sm:pb-20"
    >
      {/* Full-Bleed Shrimp Aquaculture Pond Photography */}
      <Image
        src="/images/Aerial view of Vannamei shrimp aquaculture pond with aerators at sunrise.jpg"
        alt="Aerial view of Vannamei shrimp aquaculture pond with aerators at sunrise"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Light, Natural Left-to-Right Scrim so the Golden Sunrise Horizon Shines */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06182C]/78 via-[#06182C]/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06182C]/75 via-transparent to-[#06182C]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Clean Editorial Headline & Pill CTAs */}
          <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={cn(
                "inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#ECFEFF]/90 uppercase drop-shadow-xs",
                isTelugu && "font-telugu tracking-normal"
              )}
            >
              <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
              {copy.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className={cn(
                "mt-4 font-heading text-[40px] leading-[1.06] font-extrabold tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-[68px]",
                isTelugu && "font-telugu leading-[1.18]"
              )}
            >
              {copy.hero.titleLine1}
              <span className="mt-1 block text-[#ECFEFF]">{copy.hero.titleLine2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className={cn(
                "mt-5 max-w-xl text-base leading-relaxed text-white/90 drop-shadow-xs sm:text-lg",
                isTelugu && "font-telugu"
              )}
            >
              {copy.hero.subtitle}
            </motion.p>

            {/* Reference-Style Clean Pill Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/register?role=farmer"
                className={cn(
                  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0B2545] shadow-lg transition hover:bg-[#ECFEFF] active:scale-[0.98] sm:w-auto",
                  isTelugu && "font-telugu"
                )}
              >
                <span>{copy.hero.ctaFarmer}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="#marketplace"
                className={cn(
                  "inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-[#0B2545]/50 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-[#0B2545]/75 active:scale-[0.98] sm:w-auto",
                  isTelugu && "font-telugu"
                )}
              >
                <span>{copy.hero.ctaMarketplace}</span>
              </Link>
            </motion.div>

            {/* Subtle Vannamei Category Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/85"
            >
              <span className={cn("inline-flex items-center gap-1.5 font-semibold", isTelugu && "font-telugu")}>
                <CheckCircle2 className="h-3.5 w-3.5 text-[#5EEAD4]" />
                {copy.hero.badge}
              </span>
              <span className="hidden text-white/40 sm:inline">•</span>
              <div className="flex flex-wrap items-center gap-3 text-white/80">
                {copy.hero.pillars.map((pillar) => (
                  <span key={pillar} className={cn("text-xs", isTelugu && "font-telugu")}>
                    {pillar}
                  </span>
                ))}
              </div>
            </motion.div>
        </div>
      </div>

      {/* Reference-Style Vertical Scroll Down Indicator on Right Edge */}
      <a
        href="#features"
        className="absolute right-5 bottom-8 z-10 hidden flex-col items-center gap-2 text-[10px] font-semibold tracking-[0.25em] text-white/75 transition hover:text-white lg:flex"
        aria-label="Scroll down to explore features"
      >
        <span style={{ writingMode: "vertical-rl" }}>SCROLL DOWN</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
