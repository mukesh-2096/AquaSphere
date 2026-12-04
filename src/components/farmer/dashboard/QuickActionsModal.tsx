"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";

export function QuickActionsModal() {
  const {
    activeQuickAction,
    closeQuickAction,
    ponds,
    selectedPond,
    logWaterReading,
    logFeedEntry,
    addExpenseEntry,
    logGrowthSample,
    addFarmActivity,
    showToast,
  } = useFarmerPortal();

  const [pondId, setPondId] = useState(selectedPond.id);
  const [ph, setPh] = useState("7.8");
  const [doVal, setDoVal] = useState("5.6");
  const [temp, setTemp] = useState("29.2");
  const [salinity, setSalinity] = useState("18");
  const [ammonia, setAmmonia] = useState("0.08");
  const [alkalinity, setAlkalinity] = useState("140");

  const [feedKg, setFeedKg] = useState("65");
  const [expCategory, setExpCategory] = useState("Feed");
  const [expAmount, setExpAmount] = useState("12500");
  const [avgWeightG, setAvgWeightG] = useState("21");
  const [activityTitle, setActivityTitle] = useState("Probiotic & mineral application");
  const [harvestPrice, setHarvestPrice] = useState("425");

  if (!activeQuickAction) return null;

  const titles: Record<NonNullable<typeof activeQuickAction>, string> = {
    water: "Log Water Quality",
    feed: "Record Daily Feed",
    expense: "Add Crop Expense",
    growth: "Record Growth Sample",
    activity: "Log Farm Activity",
    harvest: "List Upcoming Harvest",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetPond = ponds.find((p) => p.id === pondId) ?? selectedPond;

    if (activeQuickAction === "water") {
      logWaterReading(targetPond.id, {
        ph: Number(ph) || 7.8,
        doVal: Number(doVal) || 5.6,
        temp: Number(temp) || 29.2,
        salinity: Number(salinity) || 18,
        ammonia: Number(ammonia) || 0.08,
        alkalinity: Number(alkalinity) || 140,
      });
    } else if (activeQuickAction === "feed") {
      logFeedEntry(targetPond.id, Number(feedKg) || 60);
    } else if (activeQuickAction === "expense") {
      addExpenseEntry(targetPond.id, expCategory, Number(expAmount) || 0);
    } else if (activeQuickAction === "growth") {
      logGrowthSample(targetPond.id, Number(avgWeightG) || 20);
    } else if (activeQuickAction === "activity") {
      addFarmActivity(activityTitle || "Pond inspection", targetPond.pondName);
    } else if (activeQuickAction === "harvest") {
      showToast(
        `Sample harvest listing prepared for ${targetPond.pondName} at ₹${harvestPrice}/kg.`
      );
    }

    closeQuickAction();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B2545]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-action-title"
    >
      <div className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <h3
            id="quick-action-title"
            className="font-heading text-lg font-extrabold text-[#0B2545]"
          >
            {titles[activeQuickAction]}
          </h3>
          <button
            type="button"
            onClick={closeQuickAction}
            aria-label="Close modal"
            className="rounded-full border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="qa-pond" className="block text-xs font-bold text-slate-700">
              Select Pond / Crop
            </label>
            <select
              id="qa-pond"
              value={pondId}
              onChange={(e) => setPondId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm font-medium text-[#0B2545]"
            >
              {ponds.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.pondName} · {p.farmName} (DOC {p.doc})
                </option>
              ))}
            </select>
          </div>

          {activeQuickAction === "water" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600">pH</label>
                <input
                  type="number"
                  step="0.1"
                  value={ph}
                  onChange={(e) => setPh(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">DO (mg/L)</label>
                <input
                  type="number"
                  step="0.1"
                  value={doVal}
                  onChange={(e) => setDoVal(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Temp (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Salinity (ppt)</label>
                <input
                  type="number"
                  step="1"
                  value={salinity}
                  onChange={(e) => setSalinity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Ammonia (mg/L)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={ammonia}
                  onChange={(e) => setAmmonia(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Alkalinity (mg/L)
                </label>
                <input
                  type="number"
                  step="1"
                  value={alkalinity}
                  onChange={(e) => setAlkalinity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {activeQuickAction === "feed" && (
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Feed Quantity (kg)
              </label>
              <input
                type="number"
                min={1}
                value={feedKg}
                onChange={(e) => setFeedKg(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold"
              />
            </div>
          )}

          {activeQuickAction === "expense" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">Category</label>
                <select
                  value={expCategory}
                  onChange={(e) => setExpCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm"
                >
                  <option>Feed</option>
                  <option>Seed</option>
                  <option>Electricity</option>
                  <option>Labour</option>
                  <option>Water management</option>
                  <option>Others</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Amount (₹)</label>
                <input
                  type="number"
                  min={1}
                  value={expAmount}
                  onChange={(e) => setExpAmount(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold"
                />
              </div>
            </div>
          )}

          {activeQuickAction === "growth" && (
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Sampled Average Body Weight (grams)
              </label>
              <input
                type="number"
                step="0.5"
                min={1}
                value={avgWeightG}
                onChange={(e) => setAvgWeightG(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold"
              />
            </div>
          )}

          {activeQuickAction === "activity" && (
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Activity Description
              </label>
              <input
                type="text"
                required
                value={activityTitle}
                onChange={(e) => setActivityTitle(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
              />
            </div>
          )}

          {activeQuickAction === "harvest" && (
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Target Asking Price (₹/kg)
              </label>
              <input
                type="number"
                min={100}
                value={harvestPrice}
                onChange={(e) => setHarvestPrice(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold"
              />
            </div>
          )}

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={closeQuickAction}
              className="rounded-full border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#0891B2] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#0B2545] cursor-pointer"
            >
              Save Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
