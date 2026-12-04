"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { SessionUser } from "@/lib/auth";
import type {
  BuyerOfferRecord,
  FarmActivityItem,
  FarmerLang,
  FarmOption,
  PondCropRecord,
  QuickActionType,
} from "@/models/farmer";
import {
  DEMO_FARMS,
  INITIAL_ACTIVITIES,
  INITIAL_BUYER_OFFERS,
  INITIAL_PONDS,
} from "@/services/farmerDemoData";

interface FarmerPortalContextValue {
  user: SessionUser;
  lang: FarmerLang;
  isTelugu: boolean;
  toggleLang: () => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  farms: FarmOption[];
  selectedFarmId: string;
  setSelectedFarmId: (id: string) => void;
  ponds: PondCropRecord[];
  visiblePonds: PondCropRecord[];
  selectedPond: PondCropRecord;
  selectedPondId: string;
  setSelectedPondId: (id: string) => void;
  offers: BuyerOfferRecord[];
  selectedOffer: BuyerOfferRecord;
  selectedOfferId: string;
  setSelectedOfferId: (id: string) => void;
  activities: FarmActivityItem[];
  toggleActivityDone: (id: string) => void;
  activeQuickAction: QuickActionType | null;
  openQuickAction: (action: QuickActionType) => void;
  closeQuickAction: () => void;
  logWaterReading: (pondId: string, params: { ph: number; doVal: number; temp: number; salinity: number; ammonia: number; alkalinity: number }) => void;
  addExpenseEntry: (pondId: string, category: string, amount: number) => void;
  logFeedEntry: (pondId: string, kg: number) => void;
  logGrowthSample: (pondId: string, avgWeightG: number) => void;
  addFarmActivity: (title: string, pondName: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const FarmerPortalContext = createContext<FarmerPortalContextValue | null>(null);

export function FarmerPortalProvider({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  const [lang, setLang] = useState<FarmerLang>("en");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedFarmId, setSelectedFarmId] = useState<string>("all");
  const [ponds, setPonds] = useState<PondCropRecord[]>(INITIAL_PONDS);
  const [selectedPondId, setSelectedPondId] = useState<string>(INITIAL_PONDS[0].id);
  const [offers] = useState<BuyerOfferRecord[]>(INITIAL_BUYER_OFFERS);
  const [selectedOfferId, setSelectedOfferId] = useState<string>("buyer-b");
  const [activities, setActivities] = useState<FarmActivityItem[]>(INITIAL_ACTIVITIES);
  const [activeQuickAction, setActiveQuickAction] = useState<QuickActionType | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const visiblePonds = useMemo(() => {
    if (selectedFarmId === "all") return ponds;
    return ponds.filter((p) => p.farmId === selectedFarmId);
  }, [ponds, selectedFarmId]);

  const selectedPond = useMemo(() => {
    return (
      visiblePonds.find((p) => p.id === selectedPondId) ??
      visiblePonds[0] ??
      ponds[0]
    );
  }, [visiblePonds, selectedPondId, ponds]);

  const selectedOffer = useMemo(() => {
    return offers.find((o) => o.id === selectedOfferId) ?? offers[1] ?? offers[0];
  }, [offers, selectedOfferId]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "te" : "en"));

  const toggleActivityDone = (id: string) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "Done" ? "Pending" : "Done",
            }
          : item
      )
    );
  };

  const logWaterReading: FarmerPortalContextValue["logWaterReading"] = (pondId, params) => {
    setPonds((prev) =>
      prev.map((pond) => {
        if (pond.id !== pondId) return pond;
        return {
          ...pond,
          waterReadings: pond.waterReadings.map((r) => {
            if (r.key === "ph") {
              return { ...r, value: params.ph, recordedAt: "Just now", status: params.ph >= 7.5 && params.ph <= 8.5 ? "optimal" : "watch" };
            }
            if (r.key === "do") {
              return { ...r, value: params.doVal, recordedAt: "Just now", status: params.doVal >= 4.5 ? "optimal" : "alert" };
            }
            if (r.key === "temp") {
              return { ...r, value: params.temp, recordedAt: "Just now", status: params.temp >= 28 && params.temp <= 32 ? "optimal" : "watch" };
            }
            if (r.key === "salinity") {
              return { ...r, value: params.salinity, recordedAt: "Just now", status: "optimal" };
            }
            if (r.key === "ammonia") {
              return { ...r, value: params.ammonia, recordedAt: "Just now", status: params.ammonia <= 0.1 ? "optimal" : "alert" };
            }
            if (r.key === "alkalinity") {
              return { ...r, value: params.alkalinity, recordedAt: "Just now", status: "optimal" };
            }
            return r;
          }),
        };
      })
    );
    showToast("Water quality readings logged.");
  };

  const addExpenseEntry: FarmerPortalContextValue["addExpenseEntry"] = (
    pondId,
    category,
    amount
  ) => {
    if (!amount || amount <= 0) return;
    setPonds((prev) =>
      prev.map((pond) => {
        if (pond.id !== pondId) return pond;
        return {
          ...pond,
          totalExpenses: pond.totalExpenses + amount,
          expensesBreakdown: pond.expensesBreakdown.map((slice) =>
            slice.name === category ? { ...slice, amount: slice.amount + amount } : slice
          ),
        };
      })
    );
    setActivities((prev) => [
      {
        id: `exp-${Date.now()}`,
        title: `Expense added — ${category} (₹${amount.toLocaleString("en-IN")})`,
        subtitle: `${ponds.find((p) => p.id === pondId)?.pondName || "Pond"} · Just now`,
        category: "Expense",
        status: "Done",
      },
      ...prev,
    ]);
    showToast(`Added ₹${amount.toLocaleString("en-IN")} to ${category}.`);
  };

  const logFeedEntry: FarmerPortalContextValue["logFeedEntry"] = (pondId, kg) => {
    const pondName = ponds.find((p) => p.id === pondId)?.pondName || "Pond";
    setActivities((prev) => [
      {
        id: `feed-${Date.now()}`,
        title: `Feed updated (${kg} kg) for ${pondName}`,
        subtitle: `${pondName} · Just now`,
        category: "Feed",
        status: "Done",
      },
      ...prev,
    ]);
    showToast(`Logged ${kg} kg feed for ${pondName}.`);
  };

  const logGrowthSample: FarmerPortalContextValue["logGrowthSample"] = (
    pondId,
    avgWeightG
  ) => {
    setPonds((prev) =>
      prev.map((pond) => {
        if (pond.id !== pondId) return pond;
        const estCountPerKg = Math.max(10, Math.round(1000 / Math.max(1, avgWeightG)));
        const nextBiomass = Math.round(
          pond.estBiomassKg * (avgWeightG / Math.max(1, pond.avgWeightG))
        );
        return {
          ...pond,
          avgWeightG,
          estCountPerKg,
          estBiomassKg: nextBiomass,
          growthTrend: [
            ...pond.growthTrend.slice(0, -1),
            { day: `Day ${pond.doc}`, doc: pond.doc, weightG: avgWeightG },
          ],
        };
      })
    );
    showToast(`Updated growth sample to ${avgWeightG} g.`);
  };

  const addFarmActivity: FarmerPortalContextValue["addFarmActivity"] = (
    title,
    pondName
  ) => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title,
        subtitle: `${pondName} · Logged just now`,
        category: "Water",
        status: "Done",
      },
      ...prev,
    ]);
    showToast("Farm activity logged.");
  };

  return (
    <FarmerPortalContext.Provider
      value={{
        user,
        lang,
        isTelugu: lang === "te",
        toggleLang,
        sidebarCollapsed,
        setSidebarCollapsed,
        farms: DEMO_FARMS,
        selectedFarmId,
        setSelectedFarmId,
        ponds,
        visiblePonds,
        selectedPond,
        selectedPondId: selectedPond.id,
        setSelectedPondId,
        offers,
        selectedOffer,
        selectedOfferId: selectedOffer.id,
        setSelectedOfferId,
        activities,
        toggleActivityDone,
        activeQuickAction,
        openQuickAction: setActiveQuickAction,
        closeQuickAction: () => setActiveQuickAction(null),
        logWaterReading,
        addExpenseEntry,
        logFeedEntry,
        logGrowthSample,
        addFarmActivity,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </FarmerPortalContext.Provider>
  );
}

export function useFarmerPortal() {
  const ctx = useContext(FarmerPortalContext);
  if (!ctx) {
    throw new Error("useFarmerPortal must be used inside FarmerPortalProvider");
  }
  return ctx;
}
