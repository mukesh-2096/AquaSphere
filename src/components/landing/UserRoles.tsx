import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeUp } from "@/components/ui/MotionPrimitives";

const FARMER_BENEFITS = [
  "Manage multiple ponds",
  "Track daily farm activities",
  "Understand production costs",
  "Compare buyer offers",
  "Plan profitable harvests",
];

const BUYER_BENEFITS = [
  "Discover available harvests",
  "Filter by size and location",
  "Connect directly with farmers",
  "Submit purchase offers",
  "Track purchase orders",
];

export function UserRoles() {
  return (
    <section id="about" className="grid lg:grid-cols-2">
      {/* Left Open Panel: For Farmers */}
      <div className="bg-[#ECFEFF]/75 px-6 py-16 sm:px-12 sm:py-24 lg:px-16">
        <FadeUp className="mx-auto max-w-lg lg:ml-auto lg:mr-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold tracking-[0.16em] text-[#0F766E] uppercase">
              For Farmers
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0891B2]">
              Track → Cost → Sell
            </span>
          </div>
          <h2 className="mt-3 font-heading text-3xl leading-tight font-extrabold text-[#0B2545] sm:text-4xl">
            Take control of your crop and your earnings.
          </h2>

          <div className="relative mt-6 h-44 w-full overflow-hidden rounded-2xl border border-[#0891B2]/20 shadow-xs">
            <Image
              src="/images/role-farmer.jpg"
              alt="Shrimp farmer holding freshly harvested shrimp at the pond"
              fill
              sizes="(max-width: 1024px) 100vw, 512px"
              className="object-cover object-top"
            />
          </div>

          <ul className="mt-8 divide-y divide-[#0891B2]/15 border-y border-[#0891B2]/15">
            {FARMER_BENEFITS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 py-3.5 text-sm font-semibold text-[#0B2545] sm:text-base"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/register?role=farmer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2545] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F766E] active:scale-[0.98] sm:w-auto"
            >
              <span>Join as Farmer</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeUp>
      </div>

      {/* Right Open Panel: For Buyers */}
      <div className="bg-[#0B2545] px-6 py-16 text-white sm:px-12 sm:py-24 lg:px-16">
        <FadeUp delay={0.1} className="mx-auto max-w-lg lg:mr-auto lg:ml-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold tracking-[0.16em] text-[#67E8F9] uppercase">
              For Buyers
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#ECFEFF]">
              Discover → Bid → Source
            </span>
          </div>
          <h2 className="mt-3 font-heading text-3xl leading-tight font-extrabold text-white sm:text-4xl">
            Discover harvests and source shrimp efficiently.
          </h2>

          <div className="relative mt-6 h-44 w-full overflow-hidden rounded-2xl border border-white/15 shadow-xs">
            <Image
              src="/images/shrimp-marketplace.webp"
              alt="Fresh graded Vannamei shrimp ready for direct B2B procurement"
              fill
              sizes="(max-width: 1024px) 100vw, 512px"
              className="object-cover"
            />
          </div>

          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {BUYER_BENEFITS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 py-3.5 text-sm font-medium text-slate-200 sm:text-base"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2DD4BF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/register?role=buyer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0891B2] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F766E] active:scale-[0.98] sm:w-auto"
            >
              <span>Join as Buyer</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
