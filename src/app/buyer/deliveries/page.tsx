"use client";

import React from "react";
import Link from "next/link";
import { Truck } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import type { OrderStage } from "@/models/buyer";

const MANUAL_MILESTONES: OrderStage[] = [
  "Harvest scheduled",
  "Shrimp collected",
  "Quality and weight confirmed",
  "Payment completed",
];

export default function BuyerDeliveriesPage() {
  const { workspace, advanceOrderStage } = useBuyerPortal();

  return (
    <div className="mx-auto max-w-[1280px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Delivery &amp; Collection Tracking
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manually update harvest collection milestones, transporter details, and pond-gate weighment confirmations.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {workspace.orders.map((ord) => (
          <div
            key={ord.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                  <Truck className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
                    {ord.orderNumber} · {ord.farmName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {ord.agreedQuantityKg.toLocaleString("en-IN")} kg ({ord.countPerKg}/kg) · {ord.collectionDate}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-[#0284C7]">
                {ord.statusBadge}
              </span>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] p-3 text-xs text-slate-600 space-y-1">
              <p>
                <strong>Transporter:</strong> {ord.transporter || "Pending assignment"}
              </p>
              <p>
                <strong>Vehicle:</strong> {ord.vehicleNumber || "Not assigned"}
              </p>
              <p>
                <strong>Current Milestone:</strong>{" "}
                <span className="font-bold text-[#0891B2]">{ord.stage}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {MANUAL_MILESTONES.map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => advanceOrderStage(ord.id, stage)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition cursor-pointer ${
                    ord.stage === stage
                      ? "border-[#0891B2] bg-[#0891B2] text-white"
                      : "border-slate-200 bg-white text-[#0B2545] hover:border-[#0891B2]"
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>

            <div className="pt-1 text-right">
              <Link
                href={`/buyer/orders/${ord.id}`}
                className="text-xs font-bold text-[#0891B2] hover:underline"
              >
                Full PO &amp; Weighment Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
