"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/ui/LanguageContext";
import { cn } from "@/lib/utils";

export function CTA() {
  const { copy, isTelugu } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#0B2545] py-20 text-white sm:py-28">
      <Image
        src="/images/Aerial view of Vannamei shrimp aquaculture pond with aerators at sunrise.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2545]/95 via-[#0B2545]/80 to-[#0B2545]/90"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[920px] px-4 text-center sm:px-6 lg:px-8">
        <FadeUp>
          <h2
            className={cn(
              "font-heading text-[30px] leading-[1.12] font-extrabold tracking-tight sm:text-[46px]",
              isTelugu && "font-telugu"
            )}
          >
            {copy.cta.heading}
          </h2>
          <p
            className={cn(
              "mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg",
              isTelugu && "font-telugu"
            )}
          >
            {copy.cta.subheading}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-[#0B2545] shadow-lg transition hover:bg-[#ECFEFF] active:scale-[0.98]"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/marketplace"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 active:scale-[0.98]"
            >
              Explore Marketplace
            </Link>
          </div>

          <p
            className={cn(
              "mt-10 text-xs font-semibold tracking-[0.18em] text-[#5EEAD4] uppercase",
              isTelugu && "font-telugu"
            )}
          >
            {copy.cta.tagline}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
