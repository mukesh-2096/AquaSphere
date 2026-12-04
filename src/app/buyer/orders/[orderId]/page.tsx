"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, FileText, Truck } from "lucide-react";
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

export default function BuyerOrderDetailPage() {
  const params = useParams<{ orderId: string }>();
  const { workspace, advanceOrderStage } = useBuyerPortal();
  const order =
    workspace.orders.find((o) => o.id === params.orderId) ?? workspace.orders[0];

  const [transporter, setTransporter] = useState(
    order?.transporter ?? "Coastal Reefer Transport"
  );
  const [vehicleNumber, setVehicleNumber] = useState(
    order?.vehicleNumber ?? "AP 39 TQ 4821"
  );
  const [acceptedKg, setAcceptedKg] = useState(
    order?.acceptedQuantityKg ?? order?.agreedQuantityKg ?? 1500
  );

  if (!order) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">Order not found.</div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        href="/buyer/orders"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Purchase Orders
      </Link>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
              {order.orderNumber}
            </h1>
            <p className="text-xs text-slate-500">
              {order.farmName} · {order.district} · Invoice {order.invoiceNumber}
            </p>
          </div>
          <span className="rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-extrabold text-[#0891B2]">
            {order.stage}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-4 text-xs">
          <div className="rounded-xl bg-[#F8FAFC] p-3.5">
            <p className="text-slate-400">Agreed Purchase</p>
            <p className="mt-1 font-bold text-[#0B2545] tabular-nums">
              {order.agreedQuantityKg.toLocaleString("en-IN")} kg · {order.countPerKg} count
            </p>
            <p className="text-[#0891B2] font-bold">₹{order.agreedPricePerKg}/kg</p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3.5">
            <p className="text-slate-400">Final Payable</p>
            <p className="mt-1 font-bold text-[#0B2545] tabular-nums">
              ₹{order.finalPayableAmount.toLocaleString("en-IN")}
            </p>
            <p className="text-slate-500">Due: {order.dueDate}</p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3.5">
            <p className="text-slate-400">Amount Paid</p>
            <p className="mt-1 font-bold text-[#16A34A] tabular-nums">
              ₹{order.paidAmount.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3.5">
            <p className="text-slate-400">Pending Balance</p>
            <p className="mt-1 font-bold text-amber-600 tabular-nums">
              ₹{order.pendingAmount.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* Manual Stage & Collection Update */}
        <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B2545]">
            <Truck className="h-4 w-4 text-[#0891B2]" />
            Update Collection, Weighment &amp; Delivery Milestone
          </div>

          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div>
              <label className="mb-1 block font-bold text-slate-600">
                Transporter
              </label>
              <input
                type="text"
                value={transporter}
                onChange={(e) => setTransporter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-medium"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold text-slate-600">
                Vehicle Number
              </label>
              <input
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-medium"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold text-slate-600">
                Accepted Weight (kg)
              </label>
              <input
                type="number"
                value={acceptedKg}
                onChange={(e) => setAcceptedKg(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-bold tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {STAGES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() =>
                  advanceOrderStage(order.id, st, {
                    transporter,
                    vehicleNumber,
                    acceptedQuantityKg: acceptedKg,
                  })
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  order.stage === st
                    ? "border-[#0891B2] bg-[#0891B2] text-white"
                    : "border-slate-200 bg-white text-[#0B2545] hover:border-[#0891B2]"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
          <span className="flex items-center gap-1.5 text-slate-600">
            <FileText className="h-4 w-4 text-[#0891B2]" />
            Quality Notes: {order.qualityNotes}
          </span>
          <Link
            href="/buyer/payments"
            className="rounded-full bg-[#0B2545] px-4 py-2 font-bold text-white hover:bg-[#0891B2]"
          >
            Record Payment →
          </Link>
        </div>
      </div>
    </div>
  );
}
