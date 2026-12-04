"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Truck } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { cn } from "@/lib/utils";

export function DeliveriesAndTraceability() {
  const { workspace } = useBuyerPortal();
  const upcomingOrders = workspace.orders.slice(0, 3);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left: Upcoming Deliveries */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-6">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
              <Truck className="h-4 w-4" />
            </span>
            <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
              Upcoming Deliveries
            </h3>
          </div>
          <Link
            href="/buyer/deliveries"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0891B2] hover:underline"
          >
            Track All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {upcomingOrders.map((ord) => (
            <Link
              key={ord.id}
              href={`/buyer/orders/${ord.id}`}
              className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs transition hover:bg-[#F8FAFC] px-2 -mx-2 rounded-xl"
            >
              <span className="font-extrabold text-[#0B2545]">
                {ord.orderNumber}
              </span>
              <span className="text-slate-600 tabular-nums">
                {ord.agreedQuantityKg.toLocaleString("en-IN")} kg · {ord.countPerKg}{" "}
                count/kg
              </span>
              <span className="text-slate-500">{ord.collectionDate}</span>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                  ord.statusBadge === "In Transit"
                    ? "bg-sky-50 text-[#0284C7]"
                    : ord.statusBadge === "Completed"
                      ? "bg-emerald-50 text-[#16A34A]"
                      : "bg-[#ECFEFF] text-[#0891B2]"
                )}
              >
                {ord.statusBadge}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Right: Verified Traceable Supply Banner (matching reference image) */}
      <div className="relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#0891B2]/20 bg-gradient-to-r from-[#ECFEFF] via-white to-[#F0FDFA] p-5 shadow-2xs lg:col-span-6">
        <div className="relative z-10 max-w-md space-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-[#0B2545]">
            <span className="inline-flex items-center gap-1 text-[#0F766E]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
              Verified Farmers
            </span>
            <span className="text-slate-300">•</span>
            <span>Quality Assured</span>
            <span className="text-slate-300">•</span>
            <span>Traceable Supply</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            Buy directly from registered shrimp farmers with farmer-shared pond logs, growth sampling records, and transparent landed-cost comparisons.
          </p>
          <div className="pt-1 flex flex-wrap gap-2">
            <Link
              href="/buyer/harvests"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0891B2] hover:underline"
            >
              View Harvest Calendar <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="relative hidden h-28 w-40 shrink-0 overflow-hidden rounded-2xl border border-white shadow-sm sm:block">
          <Image
            src="/images/harvest-shrimp-hand.jpg"
            alt="Fresh traceable Vannamei shrimp harvest"
            fill
            sizes="160px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
