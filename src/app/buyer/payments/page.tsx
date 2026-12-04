"use client";

import React, { useState } from "react";
import { CheckCircle2, CreditCard } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import type { PaymentRecord } from "@/models/buyer";

const METHODS: PaymentRecord["method"][] = [
  "NEFT / RTGS",
  "Bank Transfer",
  "UPI",
  "Cash",
];

export default function BuyerPaymentsPage() {
  const { workspace, recordPayment } = useBuyerPortal();

  const totalPayable = workspace.orders.reduce(
    (sum, o) => sum + o.finalPayableAmount,
    0
  );
  const amountPaid = workspace.orders.reduce((sum, o) => sum + o.paidAmount, 0);
  const pendingAmount = workspace.orders.reduce(
    (sum, o) => sum + o.pendingAmount,
    0
  );
  const paidPct =
    totalPayable > 0 ? Math.round((amountPaid / totalPayable) * 100) : 0;

  const ordersWithDue = workspace.orders.filter((o) => o.pendingAmount > 0);
  const [selectedOrderNum, setSelectedOrderNum] = useState(
    ordersWithDue[0]?.orderNumber ?? workspace.orders[0]?.orderNumber ?? ""
  );
  const [amountInput, setAmountInput] = useState(
    ordersWithDue[0]?.pendingAmount ?? 100000
  );
  const [method, setMethod] = useState<PaymentRecord["method"]>("NEFT / RTGS");
  const [referenceId, setReferenceId] = useState("");

  const handleRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderNum || amountInput <= 0) return;
    await recordPayment(selectedOrderNum, amountInput, method, referenceId);
    setReferenceId("");
  };

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Payment Management &amp; Reconciliation
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Record bank transfers, UPI, NEFT/RTGS, and cash receipts against confirmed shrimp purchase orders.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total Payable</p>
          <p className="mt-1.5 font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
            ₹{totalPayable.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Amount Paid</p>
          <p className="mt-1.5 font-heading text-2xl font-extrabold text-[#16A34A] tabular-nums">
            ₹{amountPaid.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Pending Payments</p>
          <p className="mt-1.5 font-heading text-2xl font-extrabold text-amber-600 tabular-nums">
            ₹{pendingAmount.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Settlement Ratio</p>
          <p className="mt-1.5 font-heading text-2xl font-extrabold text-[#0891B2] tabular-nums">
            {paidPct}% Paid
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
        <div className="flex justify-between text-xs font-bold">
          <span>{paidPct}% of total payable amount recorded as paid</span>
          <span>Overdue: ₹0</span>
        </div>
        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
            style={{ width: `${paidPct}%` }}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Record Payment Form */}
        <form
          onSubmit={handleRecord}
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-4 lg:col-span-5"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <CreditCard className="h-4 w-4 text-[#0891B2]" />
            <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
              Record Farmer Payment
            </h2>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Purchase Order
            </label>
            <select
              value={selectedOrderNum}
              onChange={(e) => setSelectedOrderNum(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0B2545]"
            >
              {workspace.orders.map((o) => (
                <option key={o.id} value={o.orderNumber}>
                  {o.orderNumber} · {o.farmName} (Due ₹
                  {o.pendingAmount.toLocaleString("en-IN")})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#0B2545]">
                Amount (₹)
              </label>
              <input
                type="number"
                min={1}
                value={amountInput}
                onChange={(e) => setAmountInput(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold tabular-nums"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#0B2545]">
                Method
              </label>
              <select
                value={method}
                onChange={(e) =>
                  setMethod(e.target.value as PaymentRecord["method"])
                }
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold"
              >
                {METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Transaction Reference / UTR
            </label>
            <input
              type="text"
              value={referenceId}
              onChange={(e) => setReferenceId(e.target.value)}
              placeholder="e.g., HDFCR5202612040099"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0891B2] py-2.5 text-xs font-bold text-white hover:bg-[#0B2545] cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            Save Payment Receipt
          </button>
        </form>

        {/* Payment Ledger */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-7">
          <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
            Recorded Payment Ledger
          </h2>
          <div className="mt-4 divide-y divide-slate-100">
            {workspace.payments.map((pay) => (
              <div
                key={pay.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
              >
                <div>
                  <p className="font-extrabold text-[#0B2545]">
                    {pay.orderNumber} · {pay.farmName}
                  </p>
                  <p className="text-slate-500">
                    {pay.method} · Ref: {pay.referenceId} · {pay.paidDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-sm font-extrabold text-[#16A34A] tabular-nums">
                    ₹{pay.amount.toLocaleString("en-IN")}
                  </p>
                  <span className="text-[10px] font-bold text-emerald-700">
                    {pay.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
