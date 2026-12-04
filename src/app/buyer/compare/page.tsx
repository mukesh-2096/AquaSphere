"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Scale, Sparkles } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import type { HarvestListing } from "@/models/buyer";

function calculateComparisonMetrics(lot: HarvestListing, qtyKg: number) {
  const gross = qtyKg * lot.expectedPricePerKg;
  const landed = gross + lot.estTransportCost + lot.estHandlingCost;
  const effectivePerKg = qtyKg > 0 ? Math.round((landed / qtyKg) * 100) / 100 : 0;
  return { gross, landed, effectivePerKg };
}

export default function BuyerCompareHarvestsPage() {
  const { listings } = useBuyerPortal();
  const [farmAId, setFarmAId] = useState(listings[0]?.id ?? "");
  const [farmBId, setFarmBId] = useState(listings[1]?.id ?? "");
  const [compareQty, setCompareQty] = useState(1500);

  const farmA = listings.find((l) => l.id === farmAId) ?? listings[0];
  const farmB = listings.find((l) => l.id === farmBId) ?? listings[1] ?? listings[0];

  const metricsA = calculateComparisonMetrics(farmA, compareQty);
  const metricsB = calculateComparisonMetrics(farmB, compareQty);

  const savings = Math.abs(metricsA.landed - metricsB.landed);
  const lowerCostFarm = metricsA.landed <= metricsB.landed ? farmA : farmB;

  return (
    <div className="mx-auto max-w-[1280px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Compare Harvests (Landed Cost Intelligence)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Compare total landed procurement cost, transport, quality documentation, and payment terms side by side.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs">
          <span className="font-bold text-slate-500">Order Qty (kg):</span>
          <input
            type="number"
            min={500}
            step={100}
            value={compareQty}
            onChange={(e) => setCompareQty(Math.max(100, Number(e.target.value) || 100))}
            className="w-24 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-bold text-[#0B2545] tabular-nums outline-none"
          />
        </div>
      </div>

      {/* Farm Selectors */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
          <label className="mb-1.5 block text-xs font-bold text-[#0891B2] uppercase">
            Farm A Selection
          </label>
          <select
            value={farmA.id}
            onChange={(e) => setFarmAId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-bold text-[#0B2545] outline-none"
          >
            {listings.map((l) => (
              <option key={l.id} value={l.id}>
                {l.farmName} ({l.district} · {l.estCountPerKg} count · ₹{l.expectedPricePerKg}/kg)
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
          <label className="mb-1.5 block text-xs font-bold text-[#0F766E] uppercase">
            Farm B Selection
          </label>
          <select
            value={farmB.id}
            onChange={(e) => setFarmBId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-bold text-[#0B2545] outline-none"
          >
            {listings.map((l) => (
              <option key={l.id} value={l.id}>
                {l.farmName} ({l.district} · {l.estCountPerKg} count · ₹{l.expectedPricePerKg}/kg)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Savings Banner */}
      {savings > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0B2545] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0891B2]">
              <Sparkles className="h-5 w-5 text-white" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#67E8F9] uppercase">
                Lower Landed Cost Advantage
              </p>
              <p className="font-heading text-base font-extrabold">
                Potential procurement savings with {lowerCostFarm.farmName}: ₹
                {savings.toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          <Link
            href={`/buyer/marketplace/${lowerCostFarm.id}`}
            className="rounded-full bg-[#16A34A] px-5 py-2 text-xs font-bold text-white hover:bg-[#0F766E]"
          >
            Make Offer to {lowerCostFarm.farmName} →
          </Link>
        </div>
      )}

      {/* Comparison Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 bg-[#F8FAFC] text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              <th className="px-5 py-3.5">
                <span className="flex items-center gap-1.5">
                  <Scale className="h-3.5 w-3.5 text-[#0891B2]" />
                  Procurement Parameter
                </span>
              </th>
              <th className="px-5 py-3.5 text-[#0B2545]">{farmA.farmName}</th>
              <th className="px-5 py-3.5 text-[#0B2545]">{farmB.farmName}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-5 py-3 font-semibold text-slate-600">District &amp; Reliability</td>
              <td className="px-5 py-3 font-bold text-[#0B2545]">
                {farmA.district} · {farmA.reliabilityScore}%
              </td>
              <td className="px-5 py-3 font-bold text-[#0B2545]">
                {farmB.district} · {farmB.reliabilityScore}%
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-semibold text-slate-600">Count / kg &amp; Harvest Date</td>
              <td className="px-5 py-3 font-bold tabular-nums">
                {farmA.estCountPerKg}/kg · {farmA.harvestDateLabel}
              </td>
              <td className="px-5 py-3 font-bold tabular-nums">
                {farmB.estCountPerKg}/kg · {farmB.harvestDateLabel}
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-semibold text-slate-600">Asking Price / kg</td>
              <td className="px-5 py-3 font-bold tabular-nums">₹{farmA.expectedPricePerKg}/kg</td>
              <td className="px-5 py-3 font-bold tabular-nums">₹{farmB.expectedPricePerKg}/kg</td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-semibold text-slate-600">Gross Value ({compareQty.toLocaleString("en-IN")} kg)</td>
              <td className="px-5 py-3 font-bold tabular-nums">₹{metricsA.gross.toLocaleString("en-IN")}</td>
              <td className="px-5 py-3 font-bold tabular-nums">₹{metricsB.gross.toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-semibold text-slate-600">Est. Buyer Transport</td>
              <td className="px-5 py-3 tabular-nums">₹{farmA.estTransportCost.toLocaleString("en-IN")}</td>
              <td className="px-5 py-3 tabular-nums">₹{farmB.estTransportCost.toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-semibold text-slate-600">Est. Buyer Handling</td>
              <td className="px-5 py-3 tabular-nums">₹{farmA.estHandlingCost.toLocaleString("en-IN")}</td>
              <td className="px-5 py-3 tabular-nums">₹{farmB.estHandlingCost.toLocaleString("en-IN")}</td>
            </tr>
            <tr className="bg-[#ECFEFF]/50">
              <td className="px-5 py-3.5 font-extrabold text-[#0B2545]">Total Landed Cost</td>
              <td className="px-5 py-3.5 font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
                ₹{metricsA.landed.toLocaleString("en-IN")}
              </td>
              <td className="px-5 py-3.5 font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
                ₹{metricsB.landed.toLocaleString("en-IN")}
              </td>
            </tr>
            <tr className="bg-[#ECFEFF]/50">
              <td className="px-5 py-3.5 font-extrabold text-[#0891B2]">Effective Cost / kg</td>
              <td className="px-5 py-3.5 font-heading text-sm font-extrabold text-[#0891B2] tabular-nums">
                ₹{metricsA.effectivePerKg}/kg
              </td>
              <td className="px-5 py-3.5 font-heading text-sm font-extrabold text-[#0891B2] tabular-nums">
                ₹{metricsB.effectivePerKg}/kg
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-semibold text-slate-600">Quality &amp; Lab Report</td>
              <td className="px-5 py-3">
                <span className="inline-flex items-center gap-1 font-semibold text-[#0F766E]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {farmA.traceability.labReportUploaded ? "Lab report uploaded" : "Crop logs shared"}
                </span>
              </td>
              <td className="px-5 py-3">
                <span className="inline-flex items-center gap-1 font-semibold text-[#0F766E]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {farmB.traceability.labReportUploaded ? "Lab report uploaded" : "Crop logs shared"}
                </span>
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-semibold text-slate-600">Payment Preference</td>
              <td className="px-5 py-3">{farmA.paymentPreference}</td>
              <td className="px-5 py-3">{farmB.paymentPreference}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
