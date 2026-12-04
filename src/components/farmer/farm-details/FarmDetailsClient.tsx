"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Droplets,
  Edit3,
  Layers,
  Loader2,
  MapPin,
  Plus,
  Ruler,
  Sprout,
  Trash2,
  Waves,
  X,
} from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import {
  type FarmDetail,
  type FarmerFarmDetailsSummary,
  type PondDetail,
  type PondStatus,
  acresToHectares,
  roundArea,
} from "@/lib/farmAreaUtils";
import { cn } from "@/lib/utils";
import { InlineFarmBuilder } from "./InlineFarmBuilder";

const FARM_ACCENT_COLORS = [
  "#0891B2",
  "#0F766E",
  "#16A34A",
  "#0284C7",
  "#0D9488",
  "#2563EB",
];

const SPECIES_OPTIONS = ["Vannamei", "Black Tiger", "Scampi", "Polyculture"];
const STATUS_OPTIONS: PondStatus[] = ["Active", "Preparation", "Idle"];

function statusBadgeClass(status: PondStatus): string {
  if (status === "Active") {
    return "bg-emerald-50 text-[#16A34A] border-emerald-200/80";
  }
  if (status === "Preparation") {
    return "bg-amber-50 text-amber-700 border-amber-200/80";
  }
  return "bg-slate-100 text-slate-600 border-slate-200";
}

interface InlinePondDraft {
  farmId: string;
  pondId: string | null; // null when adding new pond
  name: string;
  areaInput: string;
  species: string;
  status: PondStatus;
  expandFarmArea: boolean;
}

export function FarmDetailsClient({
  initialSummary,
  defaultDistrict,
}: {
  initialSummary: FarmerFarmDetailsSummary;
  defaultDistrict: string;
}) {
  const { user, showToast } = useFarmerPortal();

  const [summary, setSummary] = useState<FarmerFarmDetailsSummary>(initialSummary);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDeleteFarmId, setConfirmDeleteFarmId] = useState<string | null>(null);

  const [builderState, setBuilderState] = useState<
    | { open: false }
    | { open: true; mode: "add" }
    | { open: true; mode: "edit"; farm: FarmDetail }
  >({ open: false });

  const [inlinePondDraft, setInlinePondDraft] = useState<InlinePondDraft | null>(
    null
  );

  const persistFarms = async (
    nextFarms: FarmDetail[],
    successToast: string
  ): Promise<boolean> => {
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/farmer/farm-details", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ farms: nextFarms }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        details?: FarmerFarmDetailsSummary;
      };

      if (!res.ok || !data.details) {
        setErrorMsg(data.error || "Unable to save farm details.");
        return false;
      }

      setSummary(data.details);
      showToast(successToast);
      return true;
    } catch {
      setErrorMsg("Network error while saving farm details.");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleSaveBuilderFarm = async (savedFarm: FarmDetail): Promise<boolean> => {
    const exists = summary.farms.some((f) => f.id === savedFarm.id);
    const nextFarms = exists
      ? summary.farms.map((f) => (f.id === savedFarm.id ? savedFarm : f))
      : [...summary.farms, savedFarm];

    const ok = await persistFarms(
      nextFarms,
      exists
        ? `Updated ${savedFarm.name} and whole farmer area.`
        : `Added ${savedFarm.name} (${savedFarm.totalAreaAcres.toFixed(2)} ac).`
    );

    if (ok) {
      setBuilderState({ open: false });
    }
    return ok;
  };

  const handleDeleteFarm = async (farmId: string) => {
    const target = summary.farms.find((f) => f.id === farmId);
    const nextFarms = summary.farms.filter((f) => f.id !== farmId);
    const ok = await persistFarms(
      nextFarms,
      target ? `Removed ${target.name}.` : "Farm removed."
    );
    if (ok) {
      setConfirmDeleteFarmId(null);
    }
  };

  const openInlinePondEditor = (farm: FarmDetail, pond?: PondDetail) => {
    setErrorMsg(null);
    setInlinePondDraft({
      farmId: farm.id,
      pondId: pond?.id ?? null,
      name: pond?.name ?? `Pond ${String(farm.ponds.length + 1).padStart(2, "0")}`,
      areaInput: pond ? String(pond.areaAcres) : "",
      species: pond?.species ?? "Vannamei",
      status: pond?.status ?? "Active",
      expandFarmArea: true,
    });
  };

  const handleSaveInlinePond = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlinePondDraft) return;
    setErrorMsg(null);

    const targetFarm = summary.farms.find((f) => f.id === inlinePondDraft.farmId);
    if (!targetFarm) return;

    const pondName = inlinePondDraft.name.trim();
    const areaNum = Number(inlinePondDraft.areaInput);

    if (!pondName) {
      setErrorMsg("Please enter a pond name or number.");
      return;
    }
    if (!Number.isFinite(areaNum) || areaNum <= 0) {
      setErrorMsg("Please enter a valid pond area greater than 0 acres.");
      return;
    }

    const otherPondsArea = targetFarm.ponds
      .filter((p) => p.id !== inlinePondDraft.pondId)
      .reduce((sum, p) => sum + p.areaAcres, 0);
    const projectedPondsArea = roundArea(otherPondsArea + roundArea(areaNum));
    const exceedsFarmArea = projectedPondsArea > targetFarm.totalAreaAcres + 0.001;

    if (exceedsFarmArea && !inlinePondDraft.expandFarmArea) {
      setErrorMsg(
        `Combined pond area (${projectedPondsArea.toFixed(2)} ac) exceeds "${targetFarm.name}" total area (${targetFarm.totalAreaAcres.toFixed(2)} ac). Enable auto-expand or reduce pond area.`
      );
      return;
    }

    const pondId =
      inlinePondDraft.pondId ??
      (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? `pond-${crypto.randomUUID()}`
        : `pond-${Date.now()}`);

    const savedPond: PondDetail = {
      id: pondId,
      name: pondName,
      areaAcres: roundArea(areaNum),
      species: inlinePondDraft.species,
      status: inlinePondDraft.status,
    };

    const nextFarms = summary.farms.map((farm) => {
      if (farm.id !== targetFarm.id) return farm;
      const exists = farm.ponds.some((p) => p.id === savedPond.id);
      const nextPonds = exists
        ? farm.ponds.map((p) => (p.id === savedPond.id ? savedPond : p))
        : [...farm.ponds, savedPond];

      const pondsAreaAcres = roundArea(
        nextPonds.reduce((sum, p) => sum + p.areaAcres, 0)
      );
      const totalAreaAcres =
        inlinePondDraft.expandFarmArea && pondsAreaAcres > farm.totalAreaAcres
          ? pondsAreaAcres
          : farm.totalAreaAcres;

      return {
        ...farm,
        ponds: nextPonds,
        pondsAreaAcres,
        totalAreaAcres: roundArea(totalAreaAcres),
      };
    });

    const ok = await persistFarms(
      nextFarms,
      `Saved ${savedPond.name} (${savedPond.areaAcres.toFixed(2)} ac).`
    );
    if (ok) {
      setInlinePondDraft(null);
    }
  };

  const handleDeletePond = async (farmId: string, pondId: string) => {
    const targetFarm = summary.farms.find((f) => f.id === farmId);
    if (!targetFarm) return;
    const targetPond = targetFarm.ponds.find((p) => p.id === pondId);

    const nextFarms = summary.farms.map((farm) => {
      if (farm.id !== farmId) return farm;
      const nextPonds = farm.ponds.filter((p) => p.id !== pondId);
      const pondsAreaAcres = roundArea(
        nextPonds.reduce((sum, p) => sum + p.areaAcres, 0)
      );
      return {
        ...farm,
        ponds: nextPonds,
        pondsAreaAcres,
      };
    });

    await persistFarms(
      nextFarms,
      targetPond
        ? `Removed ${targetPond.name} from ${targetFarm.name}.`
        : "Pond removed."
    );
  };

  const waterSharePct =
    summary.totalWholeAreaAcres > 0
      ? Math.min(
          100,
          Math.round(
            (summary.totalPondWaterAreaAcres / summary.totalWholeAreaAcres) * 100
          )
        )
      : 0;

  const otherFarmsWholeArea =
    builderState.open && builderState.mode === "edit"
      ? roundArea(summary.totalWholeAreaAcres - builderState.farm.totalAreaAcres)
      : summary.totalWholeAreaAcres;

  const otherFarmsCount =
    builderState.open && builderState.mode === "edit"
      ? Math.max(0, summary.totalFarmsCount - 1)
      : summary.totalFarmsCount;

  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/farmer/dashboard"
            className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dashboard
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-heading text-2xl font-extrabold text-[#0B2545] sm:text-[28px]">
              Farm Details &amp; Area Registry
            </h1>
            {summary.farms.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#16A34A]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Synced with DB
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-slate-600">
            Organize multiple farms and ponds for{" "}
            <strong className="text-[#0B2545]">{user.fullName}</strong> — tracking every pond area, farm total, and whole farming area.
          </p>
        </div>

        {!builderState.open && (
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setInlinePondDraft(null);
              setBuilderState({ open: true, mode: "add" });
            }}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0B2545] disabled:opacity-60 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>
              {summary.farms.length === 0 ? "Add First Farm" : "Add Another Farm"}
            </span>
          </button>
        )}
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#0891B2]/20 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0B2545] text-[#67E8F9]">
              <Layers className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Whole Farmer Area
              </p>
              <p className="font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
                {summary.totalWholeAreaAcres.toFixed(2)}{" "}
                <span className="text-xs font-semibold text-slate-500">Acres</span>
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            ≈ {acresToHectares(summary.totalWholeAreaAcres)} Hectares across all farms
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ECFEFF] text-[#0891B2]">
              <Droplets className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Total Pond Area
              </p>
              <p className="font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
                {summary.totalPondWaterAreaAcres.toFixed(2)}{" "}
                <span className="text-xs font-semibold text-slate-500">Acres</span>
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {summary.totalWholeAreaAcres > 0
              ? `${waterSharePct}% water-spread utilization`
              : "Combined water area of all ponds"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-[#0F766E]">
              <Sprout className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Total Farms
              </p>
              <p className="font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
                {String(summary.totalFarmsCount).padStart(2, "0")}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {summary.totalFarmsCount === 0
              ? "No farms added yet"
              : "Registered aquaculture farms"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-[#16A34A]">
              <Waves className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Total Ponds
              </p>
              <p className="font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
                {String(summary.totalPondsCount).padStart(2, "0")}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {summary.totalPondsCount === 0
              ? "Add ponds inside each farm"
              : "Individual ponds tracked"}
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* MAIN BODY: Inline Builder OR Empty State OR Saved Farms View */}
      {builderState.open ? (
        <InlineFarmBuilder
          mode={builderState.mode}
          initialFarm={builderState.mode === "edit" ? builderState.farm : null}
          defaultDistrict={defaultDistrict}
          otherFarmsWholeArea={otherFarmsWholeArea}
          otherFarmsCount={otherFarmsCount}
          saving={saving}
          onCancel={() => {
            setErrorMsg(null);
            setBuilderState({ open: false });
          }}
          onSave={handleSaveBuilderFarm}
        />
      ) : summary.farms.length === 0 ? (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFEFF] text-[#0891B2]">
              <Sprout className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-heading text-xl font-extrabold text-[#0B2545] sm:text-2xl">
              No Farm Details Added Yet
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Set up your farms and ponds in a clean, orderly flow. We&apos;ll calculate and save each pond&apos;s area, every farm&apos;s total area, and your whole farming area right here.
            </p>
          </div>

          <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/70 bg-[#F8FAFC] p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#ECFEFF] text-xs font-extrabold text-[#0891B2]">
                01
              </span>
              <h3 className="mt-3 font-heading text-sm font-bold text-[#0B2545]">
                Farm Identity &amp; Land
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Enter farm name, coastal location, and whether total land area matches your ponds or includes bunds.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-[#F8FAFC] p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 text-xs font-extrabold text-[#0F766E]">
                02
              </span>
              <h3 className="mt-3 font-heading text-sm font-bold text-[#0B2545]">
                Ponds &amp; Water Area
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                List every pond in that farm with its area in Acres, culture species, and status.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-[#F8FAFC] p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-xs font-extrabold text-[#16A34A]">
                03
              </span>
              <h3 className="mt-3 font-heading text-sm font-bold text-[#0B2545]">
                Live Totals &amp; Save
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Review live per-farm and whole-farmer area totals side-by-side and save directly to AquaSphere.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setBuilderState({ open: true, mode: "add" })}
              className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0B2545] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Your First Farm
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Proportional Whole Farmer Area Distribution Bar */}
          {summary.totalWholeAreaAcres > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-heading text-sm font-extrabold text-[#0B2545]">
                    Whole Farmer Area Distribution
                  </h2>
                  <p className="text-xs text-slate-500">
                    How your {summary.totalWholeAreaAcres.toFixed(2)} Acres total holding is split across {summary.totalFarmsCount}{" "}
                    {summary.totalFarmsCount === 1 ? "farm" : "farms"}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-bold text-[#0891B2]">
                  <Ruler className="h-3.5 w-3.5" />
                  Whole Area: {summary.totalWholeAreaAcres.toFixed(2)} Acres
                </span>
              </div>

              <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
                {summary.farms.map((farm, idx) => {
                  const pct =
                    (farm.totalAreaAcres / summary.totalWholeAreaAcres) * 100;
                  const color =
                    FARM_ACCENT_COLORS[idx % FARM_ACCENT_COLORS.length];
                  return (
                    <div
                      key={farm.id}
                      style={{ width: `${pct}%`, backgroundColor: color }}
                      title={`${farm.name}: ${farm.totalAreaAcres.toFixed(2)} Acres (${Math.round(pct)}%)`}
                      className="h-full transition-all duration-300"
                    />
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {summary.farms.map((farm, idx) => {
                  const pct = Math.round(
                    (farm.totalAreaAcres / summary.totalWholeAreaAcres) * 100
                  );
                  const color =
                    FARM_ACCENT_COLORS[idx % FARM_ACCENT_COLORS.length];
                  return (
                    <div key={farm.id} className="flex items-center gap-2 text-xs">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                      <span className="font-bold text-[#0B2545]">{farm.name}</span>
                      <span className="text-slate-500 tabular-nums">
                        {farm.totalAreaAcres.toFixed(2)} ac ({pct}%)
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Individual Farms & Clean Nested Pond Tables */}
          <div className="space-y-5">
            {summary.farms.map((farm, idx) => {
              const color = FARM_ACCENT_COLORS[idx % FARM_ACCENT_COLORS.length];
              const reserveArea = roundArea(
                Math.max(0, farm.totalAreaAcres - farm.pondsAreaAcres)
              );
              const waterPct =
                farm.totalAreaAcres > 0
                  ? Math.min(
                      100,
                      Math.round((farm.pondsAreaAcres / farm.totalAreaAcres) * 100)
                    )
                  : 0;
              const isEditingThisFarmPond =
                inlinePondDraft?.farmId === farm.id;

              return (
                <section
                  key={farm.id}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs"
                >
                  {/* Farm Card Header */}
                  <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                          style={{ backgroundColor: color }}
                        >
                          <Sprout className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-slate-500 uppercase">
                              Farm {idx + 1}
                            </span>
                            <h3 className="font-heading text-lg font-extrabold text-[#0B2545]">
                              {farm.name}
                            </h3>
                          </div>
                          <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                            <MapPin className="h-3.5 w-3.5 text-[#0891B2]" />
                            <span>{farm.location}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openInlinePondEditor(farm)}
                          disabled={saving}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFEFF] px-3.5 py-1.5 text-xs font-bold text-[#0891B2] transition hover:bg-[#0891B2] hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add Pond
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setErrorMsg(null);
                            setInlinePondDraft(null);
                            setBuilderState({ open: true, mode: "edit", farm });
                          }}
                          disabled={saving}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0B2545] transition hover:border-[#0891B2] hover:text-[#0891B2] cursor-pointer"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit Farm
                        </button>

                        {confirmDeleteFarmId === farm.id ? (
                          <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteFarm(farm.id)}
                              disabled={saving}
                              className="text-[11px] font-extrabold text-rose-600 hover:underline cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                            <span className="text-slate-300">|</span>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteFarmId(null)}
                              className="text-[11px] font-semibold text-slate-600 hover:underline cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteFarmId(farm.id)}
                            disabled={saving}
                            aria-label={`Delete ${farm.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Farm Area Metrics Bar */}
                    <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-[#F8FAFC] px-4 py-3 text-xs">
                      <div>
                        <span className="text-slate-500">Total Farm Area: </span>
                        <strong className="font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
                          {farm.totalAreaAcres.toFixed(2)} Acres
                        </strong>
                        <span className="ml-1 text-[11px] text-slate-400">
                          (≈ {acresToHectares(farm.totalAreaAcres)} ha)
                        </span>
                      </div>

                      <span className="hidden h-4 w-px bg-slate-200 sm:inline-block" />

                      <div>
                        <span className="text-slate-500">Ponds Water Area: </span>
                        <strong className="font-heading text-sm font-extrabold text-[#0891B2] tabular-nums">
                          {farm.pondsAreaAcres.toFixed(2)} Acres
                        </strong>
                        <span className="ml-1 text-[11px] text-slate-400">
                          ({waterPct}%)
                        </span>
                      </div>

                      <span className="hidden h-4 w-px bg-slate-200 sm:inline-block" />

                      <div>
                        <span className="text-slate-500">Bunds / Reserve: </span>
                        <strong className="font-bold text-[#0F766E] tabular-nums">
                          {reserveArea.toFixed(2)} Acres
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Inline Single-Pond Editor (No Modal!) */}
                  {isEditingThisFarmPond && inlinePondDraft && (
                    <form
                      onSubmit={handleSaveInlinePond}
                      className="border-b border-[#0891B2]/20 bg-[#ECFEFF]/50 px-5 py-4 sm:px-6"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-extrabold text-[#0B2545]">
                          {inlinePondDraft.pondId
                            ? `Editing ${inlinePondDraft.name}`
                            : `Add New Pond to ${farm.name}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setInlinePondDraft(null)}
                          className="rounded-lg p-1 text-slate-500 hover:bg-white hover:text-[#0B2545] cursor-pointer"
                          aria-label="Cancel pond edit"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid items-end gap-3 sm:grid-cols-12">
                        <div className="sm:col-span-3">
                          <label className="mb-1 block text-[11px] font-bold text-slate-600">
                            Pond Name / No. <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={inlinePondDraft.name}
                            onChange={(e) =>
                              setInlinePondDraft((d) =>
                                d ? { ...d, name: e.target.value } : d
                              )
                            }
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
                          />
                        </div>

                        <div className="sm:col-span-3">
                          <label className="mb-1 block text-[11px] font-bold text-slate-600">
                            Pond Area (Acres) <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              step="0.01"
                              min="0.05"
                              value={inlinePondDraft.areaInput}
                              onChange={(e) =>
                                setInlinePondDraft((d) =>
                                  d ? { ...d, areaInput: e.target.value } : d
                                )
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
                            value={inlinePondDraft.species}
                            onChange={(e) =>
                              setInlinePondDraft((d) =>
                                d ? { ...d, species: e.target.value } : d
                              )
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
                            value={inlinePondDraft.status}
                            onChange={(e) =>
                              setInlinePondDraft((d) =>
                                d
                                  ? { ...d, status: e.target.value as PondStatus }
                                  : d
                              )
                            }
                            className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0B2545] outline-none focus:border-[#0891B2]"
                          >
                            {STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center gap-2 sm:col-span-2">
                          <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0891B2] px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#0B2545] disabled:opacity-60 cursor-pointer"
                          >
                            {saving ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                            Save
                          </button>
                        </div>
                      </div>

                      <label className="mt-2.5 inline-flex items-center gap-2 text-[11px] font-medium text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={inlinePondDraft.expandFarmArea}
                          onChange={(e) =>
                            setInlinePondDraft((d) =>
                              d ? { ...d, expandFarmArea: e.target.checked } : d
                            )
                          }
                          className="h-3.5 w-3.5 accent-[#0891B2]"
                        />
                        Auto-expand farm total area if pond water area exceeds current farm area
                      </label>
                    </form>
                  )}

                  {/* Clean Ponds Table / Mobile Cards */}
                  <div className="px-5 py-4 sm:px-6">
                    {farm.ponds.length === 0 ? (
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-4 py-4">
                        <p className="text-xs font-medium text-slate-600">
                          No ponds recorded under <strong>{farm.name}</strong> yet.
                        </p>
                        <button
                          type="button"
                          onClick={() => openInlinePondEditor(farm)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0891B2] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#0B2545] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add First Pond
                        </button>
                      </div>
                    ) : (
                      <>
                        {/* Desktop Table */}
                        <div className="hidden overflow-x-auto md:block">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-slate-100 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                <th className="py-2.5 pr-4">Pond Name</th>
                                <th className="px-4 py-2.5">Species</th>
                                <th className="px-4 py-2.5">Status</th>
                                <th className="px-4 py-2.5 text-right">Pond Area (Acres)</th>
                                <th className="px-4 py-2.5 text-right">Hectares</th>
                                <th className="px-4 py-2.5">Share of Farm</th>
                                <th className="py-2.5 pl-4 text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {farm.ponds.map((pond) => {
                                const sharePct =
                                  farm.pondsAreaAcres > 0
                                    ? Math.round(
                                        (pond.areaAcres / farm.pondsAreaAcres) * 100
                                      )
                                    : 0;
                                return (
                                  <tr
                                    key={pond.id}
                                    className="transition hover:bg-[#F8FAFC]"
                                  >
                                    <td className="py-3 pr-4">
                                      <div className="flex items-center gap-2.5">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ECFEFF] text-[#0891B2]">
                                          <Waves className="h-3.5 w-3.5" />
                                        </span>
                                        <span className="font-bold text-[#0B2545]">
                                          {pond.name}
                                        </span>
                                      </div>
                                    </td>
                                    <td className="px-4 py-3 font-medium text-slate-600">
                                      {pond.species}
                                    </td>
                                    <td className="px-4 py-3">
                                      <span
                                        className={cn(
                                          "inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                                          statusBadgeClass(pond.status)
                                        )}
                                      >
                                        {pond.status}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-right font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
                                      {pond.areaAcres.toFixed(2)} ac
                                    </td>
                                    <td className="px-4 py-3 text-right font-medium text-slate-500 tabular-nums">
                                      {acresToHectares(pond.areaAcres)} ha
                                    </td>
                                    <td className="px-4 py-3">
                                      <div className="flex items-center gap-2">
                                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                                          <div
                                            className="h-full rounded-full bg-[#0891B2]"
                                            style={{ width: `${sharePct}%` }}
                                          />
                                        </div>
                                        <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                                          {sharePct}%
                                        </span>
                                      </div>
                                    </td>
                                    <td className="py-3 pl-4 text-right">
                                      <div className="inline-flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            openInlinePondEditor(farm, pond)
                                          }
                                          disabled={saving}
                                          className="rounded-lg px-2 py-1 text-[11px] font-bold text-[#0891B2] hover:bg-[#ECFEFF] cursor-pointer"
                                        >
                                          Edit
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleDeletePond(farm.id, pond.id)
                                          }
                                          disabled={saving}
                                          className="rounded-lg px-2 py-1 text-[11px] font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
                                        >
                                          Remove
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>

                        {/* Mobile Cards */}
                        <div className="grid gap-3 md:hidden">
                          {farm.ponds.map((pond) => (
                            <div
                              key={pond.id}
                              className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Waves className="h-4 w-4 text-[#0891B2]" />
                                  <span className="font-bold text-[#0B2545] text-sm">
                                    {pond.name}
                                  </span>
                                </div>
                                <span
                                  className={cn(
                                    "rounded-full border px-2 py-0.5 text-[10px] font-bold",
                                    statusBadgeClass(pond.status)
                                  )}
                                >
                                  {pond.status}
                                </span>
                              </div>
                              <div className="mt-2.5 flex items-baseline justify-between text-xs">
                                <span className="text-slate-500">{pond.species}</span>
                                <span className="font-heading text-sm font-extrabold text-[#0B2545] tabular-nums">
                                  {pond.areaAcres.toFixed(2)} Acres (≈{" "}
                                  {acresToHectares(pond.areaAcres)} ha)
                                </span>
                              </div>
                              <div className="mt-2.5 flex justify-end gap-2 border-t border-slate-200/70 pt-2">
                                <button
                                  type="button"
                                  onClick={() => openInlinePondEditor(farm, pond)}
                                  className="text-[11px] font-bold text-[#0891B2] cursor-pointer"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeletePond(farm.id, pond.id)
                                  }
                                  className="text-[11px] font-bold text-rose-600 cursor-pointer"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
