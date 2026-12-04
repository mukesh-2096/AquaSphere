"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";

const DISTRICTS = [
  "Bapatla",
  "Nellore",
  "West Godavari",
  "Krishna",
  "Prakasam",
];

export default function NewRequirementPage() {
  const router = useRouter();
  const { createRequirement } = useBuyerPortal();

  const [species, setSpecies] = useState("Vannamei");
  const [requiredQuantityKg, setRequiredQuantityKg] = useState(5000);
  const [minCountPerKg, setMinCountPerKg] = useState(40);
  const [maxCountPerKg, setMaxCountPerKg] = useState(50);
  const [minPricePerKg, setMinPricePerKg] = useState(420);
  const [maxPricePerKg, setMaxPricePerKg] = useState(500);
  const [preferredLocations, setPreferredLocations] = useState<string[]>([
    "Nellore",
    "Krishna",
    "Bapatla",
  ]);
  const [requiredByDate, setRequiredByDate] = useState("2026-12-20");
  const [purchaseType, setPurchaseType] = useState<
    "Multiple farms accepted" | "Single farm"
  >("Multiple farms accepted");
  const [paymentTerms, setPaymentTerms] = useState("Immediate payment");
  const [collectionMethod, setCollectionMethod] = useState<
    "Buyer pickup" | "Farmer delivery"
  >("Buyer pickup");
  const [notes, setNotes] = useState(
    "Export-grade uniform count shrimp with shared pond water logs."
  );
  const [submitting, setSubmitting] = useState(false);

  const toggleLocation = (loc: string) => {
    setPreferredLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createRequirement({
        species,
        requiredQuantityKg,
        minCountPerKg,
        maxCountPerKg,
        minPricePerKg,
        maxPricePerKg,
        preferredLocations,
        requiredByDate,
        purchaseType,
        paymentTerms,
        collectionMethod,
        notes,
      });
      router.push("/buyer/requirements");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/buyer/requirements"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Requirements
        </Link>
        <h1 className="mt-2 font-heading text-2xl font-extrabold text-[#0B2545]">
          New Procurement Requirement
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Specify your required quantity, count range, and price band to match with upcoming harvests.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Species
            </label>
            <select
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#0B2545] outline-none"
            >
              <option value="Vannamei">Vannamei (Litopenaeus vannamei)</option>
              <option value="Black Tiger">Black Tiger</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Required Quantity (kg)
            </label>
            <input
              type="number"
              min={500}
              step={100}
              value={requiredQuantityKg}
              onChange={(e) => setRequiredQuantityKg(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-bold text-[#0B2545] tabular-nums outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Preferred Count Range (/kg)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={minCountPerKg}
                onChange={(e) => setMinCountPerKg(Number(e.target.value) || 20)}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0B2545] outline-none"
              />
              <input
                type="number"
                value={maxCountPerKg}
                onChange={(e) => setMaxCountPerKg(Number(e.target.value) || 80)}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0B2545] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Target Price Band (₹/kg)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={minPricePerKg}
                onChange={(e) => setMinPricePerKg(Number(e.target.value) || 300)}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0B2545] outline-none"
              />
              <input
                type="number"
                value={maxPricePerKg}
                onChange={(e) => setMaxPricePerKg(Number(e.target.value) || 600)}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0B2545] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Required By Date
            </label>
            <input
              type="date"
              value={requiredByDate}
              onChange={(e) => setRequiredByDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0B2545] outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Purchase Type
            </label>
            <select
              value={purchaseType}
              onChange={(e) =>
                setPurchaseType(
                  e.target.value as "Multiple farms accepted" | "Single farm"
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0B2545] outline-none"
            >
              <option value="Multiple farms accepted">Multiple farms accepted</option>
              <option value="Single farm">Single farm only</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Payment Terms
            </label>
            <select
              value={paymentTerms}
              onChange={(e) => setPaymentTerms(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0B2545] outline-none"
            >
              <option value="Immediate payment">Immediate payment</option>
              <option value="Within 3 days">Within 3 days</option>
              <option value="Within 7 days">Within 7 days</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Collection Method
            </label>
            <select
              value={collectionMethod}
              onChange={(e) =>
                setCollectionMethod(
                  e.target.value as "Buyer pickup" | "Farmer delivery"
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0B2545] outline-none"
            >
              <option value="Buyer pickup">Buyer pickup</option>
              <option value="Farmer delivery">Farmer delivery</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-[#0B2545]">
            Preferred Coastal Districts
          </label>
          <div className="flex flex-wrap gap-2">
            {DISTRICTS.map((loc) => {
              const active = preferredLocations.includes(loc);
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => toggleLocation(loc)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "border-[#0891B2] bg-[#ECFEFF] text-[#0891B2]"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#0B2545]">
            Quality &amp; Procurement Notes
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-medium text-[#0B2545] outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0891B2] py-3 text-xs font-bold text-white shadow-sm hover:bg-[#0B2545] disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Publishing Requirement...
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Publish Requirement &amp; Match Farms
            </>
          )}
        </button>
      </form>
    </div>
  );
}
