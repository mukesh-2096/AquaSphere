"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, PackageCheck } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import type { OrderStage } from "@/models/buyer";

const STAGES: OrderStage[] = [
  "Offer accepted",
  "Purchase order confirmed",
  "Harvest scheduled",
  "Shrimp collected",
  "Quality and weight confirmed",
  "Payment completed",
];

export default function BuyerOrdersPage() {
  const { workspace } = useBuyerPortal();

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Purchase Orders
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track agreed harvest orders, collection dates, quality weighment, and settlement status.
          </p>
        </div>

        <Link
          href="/buyer/deliveries"
          className="rounded-full bg-[#0891B2] px-5 py-2 text-xs font-bold text-white hover:bg-[#0B2545]"
        >
          Manage Delivery Tracking
        </Link>
      </div>

      <div className="space-y-4">
        {workspace.orders.map((ord) => {
          const stageIdx = STAGES.indexOf(ord.stage);
          return (
            <div
              key={ord.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                    <PackageCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
                        {ord.orderNumber}
                      </h2>
                      <span className="rounded-full bg-[#ECFEFF] px-2.5 py-0.5 text-[11px] font-bold text-[#0891B2]">
                        {ord.statusBadge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {ord.farmName} · {ord.district} · Invoice {ord.invoiceNumber}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/buyer/orders/${ord.id}`}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#0B2545] hover:border-[#0891B2]"
                >
                  Open PO Details
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#F8FAFC] p-3.5 text-xs sm:grid-cols-4">
                <div>
                  <span className="text-slate-400">Agreed Quantity</span>
                  <p className="font-bold text-[#0B2545] tabular-nums">
                    {ord.agreedQuantityKg.toLocaleString("en-IN")} kg ({ord.countPerKg}/kg)
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Agreed Price</span>
                  <p className="font-bold text-[#0B2545] tabular-nums">
                    ₹{ord.agreedPricePerKg}/kg
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Collection Date</span>
                  <p className="font-bold text-[#0B2545]">{ord.collectionDate}</p>
                </div>
                <div>
                  <span className="text-slate-400">Gross Value / Pending</span>
                  <p className="font-bold text-[#0891B2] tabular-nums">
                    ₹{ord.grossValue.toLocaleString("en-IN")} (₹
                    {ord.pendingAmount.toLocaleString("en-IN")} due)
                  </p>
                </div>
              </div>

              {/* 6-Stage Progress */}
              <div className="mt-4 grid gap-2 sm:grid-cols-6">
                {STAGES.map((st, idx) => {
                  const done = idx <= stageIdx;
                  return (
                    <div
                      key={st}
                      className={`rounded-xl px-2.5 py-2 text-center text-[10px] font-bold ${
                        done
                          ? "bg-[#0891B2] text-white"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {st}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
