"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Droplets,
  Layers,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Ruler,
  Sprout,
  Trash2,
  Waves,
} from "lucide-react";
import {
  type FarmDetail,
  type PondDetail,
  type PondStatus,
  acresToHectares,
  roundArea,
} from "@/lib/farmAreaUtils";
import { cn } from "@/lib/utils";

const SPECIES_OPTIONS = ["Vannamei", "Black Tiger", "Scampi", "Polyculture"];
const STATUS_OPTIONS: PondStatus[] = ["Active", "Preparation", "Idle"];

interface DraftPond {
  id: string;
  name: string;
  areaInput: string;
  species: string;
  status: PondStatus;
}

interface InlineFarmBuilderProps {
  mode: "add" | "edit";
  initialFarm?: FarmDetail | null;
  defaultDistrict: string;
  otherFarmsWholeArea: number;
  otherFarmsCount: number;
  saving: boolean;
  onCancel: () => void;
  onSave: (farm: FarmDetail) => Promise<boolean>;
}

function makeTempId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createEmptyPond(index: number): DraftPond {
  const num = String(index + 1).padStart(2, "0");
  return {
    id: makeTempId("pond"),
    name: `Pond ${num}`,
    areaInput: "",
    species: "Vannamei",
    status: "Active",
  };
}

export function InlineFarmBuilder({
  mode,
  initialFarm,
  defaultDistrict,
  otherFarmsWholeArea,
  otherFarmsCount,
  saving,
  onCancel,
  onSave,
}: InlineFarmBuilderProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const [farmName, setFarmName] = useState(initialFarm?.name ?? "");
  const [location, setLocation] = useState(
    initialFarm?.location ?? defaultDistrict
  );

  // If editing an existing farm whose totalAreaAcres differs from pondsAreaAcres, default to custom
  const [areaMode, setAreaMode] = useState<"auto" | "custom">(() => {
    if (
      initialFarm &&
      Math.abs(initialFarm.totalAreaAcres - initialFarm.pondsAreaAcres) > 0.01
    ) {
      return "custom";
    }
    return "auto";
  });

  const [farmAreaInput, setFarmAreaInput] = useState(
    initialFarm ? String(initialFarm.totalAreaAcres) : ""
  );

  const [ponds, setPonds] = useState<DraftPond[]>(() => {
    if (initialFarm && initialFarm.ponds.length > 0) {
      return initialFarm.ponds.map((p) => ({
        id: p.id,
        name: p.name,
        areaInput: String(p.areaAcres),
        species: p.species,
        status: p.status,
      }));
    }
    return [createEmptyPond(0), createEmptyPond(1)];
  });

  const setPondCount = (nextCount: number) => {
    const safe = Math.max(1, Math.min(30, nextCount));
    setFormError(null);
    setPonds((prev) => {
      if (safe === prev.length) return prev;
      if (safe < prev.length) return prev.slice(0, safe);
      const copy = [...prev];
      for (let i = prev.length; i < safe; i++) {
        copy.push(createEmptyPond(i));
      }
      return copy;
    });
  };

  const pondsAreaSum = useMemo(() => {
    return roundArea(
      ponds.reduce((sum, p) => {
        const val = Number(p.areaInput);
        return sum + (Number.isFinite(val) && val > 0 ? val : 0);
      }, 0)
    );
  }, [ponds]);

  const parsedCustomArea = Number(farmAreaInput);
  const effectiveFarmArea =
    areaMode === "auto"
      ? pondsAreaSum
      : Number.isFinite(parsedCustomArea) && parsedCustomArea > 0
        ? roundArea(parsedCustomArea)
        : 0;

  const areaMismatch =
    areaMode === "custom" &&
    pondsAreaSum > 0 &&
    effectiveFarmArea > 0 &&
    pondsAreaSum > effectiveFarmArea + 0.001;

  const bundReserveArea = roundArea(
    Math.max(0, effectiveFarmArea - pondsAreaSum)
  );
  const waterPct =
    effectiveFarmArea > 0
      ? Math.min(100, Math.round((pondsAreaSum / effectiveFarmArea) * 100))
      : 0;
  const projectedWholeArea = roundArea(
    otherFarmsWholeArea + effectiveFarmArea
  );

  const updatePond = (id: string, patch: Partial<DraftPond>) => {
    setFormError(null);
    setPonds((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const removePond = (id: string) => {
    if (ponds.length <= 1) return;
    setFormError(null);
    setPonds((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!farmName.trim()) {
      setFormError("Please enter a name for this farm (e.g., Penubajji Main Farm).");
      return;
    }
    if (!location.trim()) {
      setFormError("Please enter the farm's village, mandal, or district.");
      return;
    }

    for (let i = 0; i < ponds.length; i++) {
      const p = ponds[i];
      if (!p.name.trim()) {
        setFormError(`Please enter a name or number for Pond #${i + 1}.`);
        return;
      }
      const area = Number(p.areaInput);
      if (!Number.isFinite(area) || area <= 0) {
        setFormError(
          `Please enter a pond area greater than 0 acres for "${p.name.trim()}".`
        );
        return;
      }
    }

    if (areaMode === "custom" && effectiveFarmArea <= 0) {
      setFormError("Please enter a valid Total Farm Area greater than 0 acres.");
      return;
    }

    if (areaMismatch) {
      setFormError(
        `Combined pond area (${pondsAreaSum.toFixed(2)} ac) exceeds Total Farm Area (${effectiveFarmArea.toFixed(2)} ac). Update Total Farm Area or switch to Auto from ponds.`
      );
      return;
    }

    const normalizedPonds: PondDetail[] = ponds.map((p) => ({
      id: p.id,
      name: p.name.trim(),
      areaAcres: roundArea(Number(p.areaInput)),
      species: p.species,
      status: p.status,
    }));

    const payload: FarmDetail = {
      id: initialFarm?.id ?? makeTempId("farm"),
      name: farmName.trim(),
      location: location.trim(),
      totalAreaAcres: effectiveFarmArea,
      pondsAreaAcres: pondsAreaSum,
      ponds: normalizedPonds,
    };

    await onSave(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Inline Builder Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#0B2545] transition hover:border-[#0891B2] hover:text-[#0891B2] cursor-pointer"
            aria-label="Back to saved farms"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0891B2] uppercase">
              <Sprout className="h-3.5 w-3.5" />
              {mode === "add" ? "New Farm Setup" : "Editing Farm"}
            </span>
            <h2 className="font-heading text-lg font-extrabold text-[#0B2545]">
              {mode === "add"
                ? "Add Farm & Pond Details"
                : `Update ${initialFarm?.name}`}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0891B2] px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#0B2545] disabled:opacity-60 cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Save Farm Details
              </>
            )}
          </button>
        </div>
      </div>

      {formError && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          <span>{formError}</span>
        </div>
      )}

      {/* Split Workspace: Orderly Form (Left) + Live Area Receipt (Right) */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* SECTION 1: FARM DETAILS */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-xs font-extrabold text-[#0891B2]">
                01
              </span>
              <div>
                <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
                  Farm Information &amp; Land Area
                </h3>
                <p className="text-xs text-slate-500">
                  Name your farm, specify its coastal location, and choose how total farm area is calculated.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0B2545]">
                  Farm Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Sprout className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0891B2]" />
                  <input
                    type="text"
                    value={farmName}
                    onChange={(e) => {
                      setFormError(null);
                      setFarmName(e.target.value);
                    }}
                    placeholder="e.g., Penubajji Main Farm"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#0B2545] outline-none transition focus:border-[#0891B2] focus:bg-white focus:ring-3 focus:ring-[#0891B2]/15"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0B2545]">
                  Village / Mandal / District <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0891B2]" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => {
                      setFormError(null);
                      setLocation(e.target.value);
                    }}
                    placeholder="e.g., Bhimavaram, West Godavari"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#0B2545] outline-none transition focus:border-[#0891B2] focus:bg-white focus:ring-3 focus:ring-[#0891B2]/15"
                  />
                </div>
              </div>
            </div>

            {/* Total Farm Area Control */}
            <div className="mt-5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#0B2545]">
                    Total Farm Land Area
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Auto-sum pond areas or enter full land area including bunds &amp; channels.
                  </p>
                </div>

                {/* Segmented Toggle */}
                <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setAreaMode("auto");
                    }}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer",
                      areaMode === "auto"
                        ? "bg-[#0891B2] text-white shadow-2xs"
                        : "text-slate-600 hover:text-[#0B2545]"
                    )}
                  >
                    Auto from Ponds
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      if (!farmAreaInput && pondsAreaSum > 0) {
                        setFarmAreaInput(String(pondsAreaSum));
                      }
                      setAreaMode("custom");
                    }}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer",
                      areaMode === "custom"
                        ? "bg-[#0B2545] text-white shadow-2xs"
                        : "text-slate-600 hover:text-[#0B2545]"
                    )}
                  >
                    Custom Total
                  </button>
                </div>
              </div>

              {areaMode === "auto" ? (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0891B2]/20 bg-white px-4 py-2.5">
                  <span className="text-xs font-medium text-slate-600">
                    Calculated automatically from your ponds below
                  </span>
                  <span className="font-heading text-sm font-extrabold text-[#0891B2] tabular-nums">
                    {pondsAreaSum.toFixed(2)} Acres
                    <span className="ml-1.5 text-[11px] font-semibold text-slate-400">
                      (≈ {acresToHectares(pondsAreaSum)} ha)
                    </span>
                  </span>
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="relative min-w-[200px] flex-1">
                    <Ruler className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0891B2]" />
                    <input
                      type="number"
                      step="0.01"
                      min="0.05"
                      value={farmAreaInput}
                      onChange={(e) => {
                        setFormError(null);
                        setFarmAreaInput(e.target.value);
                      }}
                      placeholder="e.g., 5.50"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-16 pl-10 text-sm font-bold text-[#0B2545] tabular-nums outline-none focus:border-[#0891B2] focus:ring-3 focus:ring-[#0891B2]/15"
                    />
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                      Acres
                    </span>
                  </div>
                  {effectiveFarmArea > 0 && (
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      ≈ {acresToHectares(effectiveFarmArea)} Hectares
                    </span>
                  )}
                </div>
              )}

              {areaMismatch && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  <span className="font-medium">
                    Pond sum ({pondsAreaSum.toFixed(2)} ac) exceeds custom farm area ({effectiveFarmArea.toFixed(2)} ac).
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setFarmAreaInput(String(pondsAreaSum));
                    }}
                    className="rounded-full bg-[#0B2545] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#0891B2] cursor-pointer"
                  >
                    Match to {pondsAreaSum.toFixed(2)} ac
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* SECTION 2: PONDS IN THIS FARM */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-xs font-extrabold text-[#0F766E]">
                  02
                </span>
                <div>
                  <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
                    Ponds in This Farm
                  </h3>
                  <p className="text-xs text-slate-500">
                    Enter each pond&apos;s name, water area in Acres, culture species, and status.
                  </p>
                </div>
              </div>

              {/* Clean Pond Count Stepper */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-slate-500">Ponds:</span>
                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-0.5">
                  <button
                    type="button"
                    onClick={() => setPondCount(ponds.length - 1)}
                    disabled={ponds.length <= 1}
                    aria-label="Decrease ponds"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-[#0B2545] transition hover:bg-white disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-8 text-center text-xs font-extrabold text-[#0B2545] tabular-nums">
                    {ponds.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPondCount(ponds.length + 1)}
                    aria-label="Increase ponds"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-[#0B2545] transition hover:bg-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {ponds.map((pond, idx) => {
                const areaNum = Number(pond.areaInput);
                const validArea = Number.isFinite(areaNum) && areaNum > 0;
                return (
                  <div
                    key={pond.id}
                    className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 transition focus-within:border-[#0891B2]/60 focus-within:bg-white sm:p-4"
                  >
                    <div className="grid items-end gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-4">
                        <label className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#0891B2]/15 text-[10px] font-extrabold text-[#0891B2]">
                            {idx + 1}
                          </span>
                          Pond Name / No. <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={pond.name}
                          onChange={(e) =>
                            updatePond(pond.id, { name: e.target.value })
                          }
                          placeholder={`Pond ${String(idx + 1).padStart(2, "0")}`}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="mb-1 block text-[11px] font-bold text-slate-600">
                          Area (Acres) <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            step="0.01"
                            min="0.05"
                            value={pond.areaInput}
                            onChange={(e) =>
                              updatePond(pond.id, { areaInput: e.target.value })
                            }
                            placeholder="1.50"
                            className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-9 pl-3 text-xs font-bold text-[#0B2545] tabular-nums outline-none focus:border-[#0891B2]"
                          />
                          <span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                            ac
                          </span>
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-[11px] font-bold text-slate-600">
                          Species
                        </label>
                        <select
                          value={pond.species}
                          onChange={(e) =>
                            updatePond(pond.id, { species: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
                        >
                          {SPECIES_OPTIONS.map((sp) => (
                            <option key={sp} value={sp}>
                              {sp}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-[11px] font-bold text-slate-600">
                          Status
                        </label>
                        <select
                          value={pond.status}
                          onChange={(e) =>
                            updatePond(pond.id, {
                              status: e.target.value as PondStatus,
                            })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center justify-between sm:col-span-1 sm:justify-end">
                        {validArea && (
                          <span className="text-[10px] font-medium text-slate-400 sm:hidden">
                            ≈ {acresToHectares(areaNum)} ha
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => removePond(pond.id)}
                          disabled={ponds.length <= 1}
                          aria-label={`Remove ${pond.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                setPonds((prev) => [...prev, createEmptyPond(prev.length)])
              }
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[#0891B2]/50 bg-[#ECFEFF]/40 py-2.5 text-xs font-bold text-[#0891B2] transition hover:bg-[#ECFEFF] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Another Pond
            </button>
          </section>
        </div>

        {/* RIGHT STICKY COLUMN: LIVE AREA RECEIPT */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-[#0891B2] uppercase">
                  Live Area Summary
                </p>
                <h3 className="font-heading text-base font-extrabold text-[#0B2545]">
                  {farmName.trim() || "Untitled Farm"}
                </h3>
                <p className="text-xs text-slate-500">
                  {location.trim() || "Coastal Aquaculture Farm"}
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                <Waves className="h-5 w-5" />
              </span>
            </div>

            {/* Farm Metrics */}
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <Droplets className="h-3.5 w-3.5 text-[#0891B2]" />
                  Pond Water Area ({ponds.length}{" "}
                  {ponds.length === 1 ? "pond" : "ponds"})
                </span>
                <span className="font-extrabold text-[#0891B2] tabular-nums">
                  {pondsAreaSum.toFixed(2)} ac
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Bunds / Channels / Reserve</span>
                <span className="font-bold text-slate-700 tabular-nums">
                  {bundReserveArea.toFixed(2)} ac
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                <span className="font-bold text-[#0B2545]">Total Farm Area</span>
                <span className="font-heading text-base font-extrabold text-[#0B2545] tabular-nums">
                  {effectiveFarmArea.toFixed(2)} ac
                </span>
              </div>
            </div>

            {/* Water-Spread Utilization Bar */}
            <div className="mt-3">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0891B2] to-[#0F766E] transition-all duration-300"
                  style={{ width: `${waterPct}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                {waterPct}% pond water-spread of total farm land
              </p>
            </div>

            {/* Whole Farmer Total Highlight */}
            <div className="mt-5 rounded-2xl bg-[#0B2545] p-4 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-wider text-[#67E8F9] uppercase">
                  Whole Farmer Total Area
                </span>
                <Layers className="h-4 w-4 text-[#67E8F9]" />
              </div>

              {otherFarmsCount > 0 && (
                <div className="mt-2 space-y-1 border-b border-white/10 pb-2 text-[11px] text-slate-300">
                  <div className="flex justify-between">
                    <span>
                      Other {otherFarmsCount}{" "}
                      {otherFarmsCount === 1 ? "farm" : "farms"}
                    </span>
                    <span className="tabular-nums">
                      {otherFarmsWholeArea.toFixed(2)} ac
                    </span>
                  </div>
                  <div className="flex justify-between text-[#67E8F9]">
                    <span>+ This farm</span>
                    <span className="tabular-nums">
                      {effectiveFarmArea.toFixed(2)} ac
                    </span>
                  </div>
                </div>
              )}

              <p className="mt-2 font-heading text-2xl font-extrabold tabular-nums">
                {projectedWholeArea.toFixed(2)}{" "}
                <span className="text-sm font-semibold text-slate-300">
                  Acres
                </span>
              </p>
              <p className="text-[11px] text-slate-300 tabular-nums">
                ≈ {acresToHectares(projectedWholeArea)} Hectares total
              </p>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#0F766E] disabled:opacity-60 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving to AquaSphere...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Save Farm &amp; Update Totals
                </>
              )}
            </button>
          </div>
        </aside>
      </div>
    </form>
  );
}
