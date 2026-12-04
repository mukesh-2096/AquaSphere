"use client";

import React from "react";
import { Download, FileText } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";

export default function BuyerReportsPage() {
  const { workspace, showToast } = useBuyerPortal();

  const downloadCsv = () => {
    const header = [
      "Order Number",
      "Farm",
      "District",
      "Qty (kg)",
      "Count/kg",
      "Price/kg",
      "Final Payable",
      "Paid",
      "Pending",
      "Stage",
    ];
    const rows = workspace.orders.map((o) => [
      o.orderNumber,
      o.farmName,
      o.district,
      String(o.agreedQuantityKg),
      String(o.countPerKg),
      String(o.agreedPricePerKg),
      String(o.finalPayableAmount),
      String(o.paidAmount),
      String(o.pendingAmount),
      o.stage,
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aquasphere-buyer-procurement-report.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Procurement CSV report downloaded.");
  };

  return (
    <div className="mx-auto max-w-[1280px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Procurement Reports
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Export completed purchase orders, invoice numbers, and settlement balances.
          </p>
        </div>

        <button
          type="button"
          onClick={downloadCsv}
          className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0B2545] cursor-pointer"
        >
          <Download className="h-4 w-4" />
          Download CSV Report
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
        <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
          <FileText className="h-4 w-4 text-[#0891B2]" />
          <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
            Purchase &amp; Settlement Statement
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-[#F8FAFC] text-[11px] font-bold text-slate-500 uppercase">
                <th className="px-5 py-3">Order / Invoice</th>
                <th className="px-4 py-3">Supplier</th>
                <th className="px-4 py-3 text-right">Quantity</th>
                <th className="px-4 py-3 text-right">Rate</th>
                <th className="px-4 py-3 text-right">Payable</th>
                <th className="px-4 py-3 text-right">Paid</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {workspace.orders.map((ord) => (
                <tr key={ord.id}>
                  <td className="px-5 py-3.5 font-bold text-[#0B2545]">
                    {ord.orderNumber}
                    <span className="block text-[10px] font-normal text-slate-400">
                      {ord.invoiceNumber}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    {ord.farmName}
                    <span className="block text-[10px] text-slate-400">
                      {ord.district}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums">
                    {ord.agreedQuantityKg.toLocaleString("en-IN")} kg
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums">
                    ₹{ord.agreedPricePerKg}/kg
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold tabular-nums">
                    ₹{ord.finalPayableAmount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold text-[#16A34A] tabular-nums">
                    ₹{ord.paidAmount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-[#0891B2]">
                    {ord.stage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
