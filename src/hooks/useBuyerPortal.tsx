"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { SessionUser } from "@/lib/auth";
import type {
  BuyerBusinessProfile,
  BuyerLang,
  BuyerOffer,
  BuyerWorkspaceState,
  HarvestListing,
  OrderStage,
  PaymentRecord,
  PurchaseOrder,
  PurchaseRequirement,
} from "@/models/buyer";
import { DEMO_HARVEST_LISTINGS } from "@/services/buyerDemoData";

export interface SubmitOfferPayload {
  listing: HarvestListing;
  quantityKg: number;
  offeredPricePerKg: number;
  transportPaidBy: "Buyer" | "Farmer" | "Split";
  transportCharges: number;
  sellerDeductions: number;
  buyerHandlingCharges: number;
  paymentTerms: string;
  requiredCountRange: string;
  collectionDate: string;
  quantityTolerance: string;
  qualityRequirements: string;
  rejectionConditions: string;
  deductionBreakdown: string;
  offerExpiry: string;
  additionalTerms: string;
}

export interface CreateRequirementPayload {
  species: string;
  requiredQuantityKg: number;
  minCountPerKg: number;
  maxCountPerKg: number;
  minPricePerKg: number;
  maxPricePerKg: number;
  preferredLocations: string[];
  requiredByDate: string;
  purchaseType: "Multiple farms accepted" | "Single farm";
  paymentTerms: string;
  collectionMethod: "Buyer pickup" | "Farmer delivery";
  notes: string;
}

interface BuyerPortalContextValue {
  user: SessionUser;
  lang: BuyerLang;
  isTelugu: boolean;
  toggleLang: () => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  selectedRange: string;
  setSelectedRange: (rng: string) => void;
  listings: HarvestListing[];
  filteredListings: HarvestListing[];
  workspace: BuyerWorkspaceState;
  savingWorkspace: boolean;
  toggleSaveListing: (listingId: string) => Promise<void>;
  submitOffer: (payload: SubmitOfferPayload) => Promise<BuyerOffer>;
  acceptCounterOffer: (offerId: string) => Promise<void>;
  sendCounterOffer: (
    offerId: string,
    newPricePerKg: number,
    newQuantityKg: number,
    note: string
  ) => Promise<void>;
  cancelOffer: (offerId: string) => Promise<void>;
  createRequirement: (payload: CreateRequirementPayload) => Promise<PurchaseRequirement>;
  advanceOrderStage: (
    orderId: string,
    stage: OrderStage,
    extras?: { transporter?: string; vehicleNumber?: string; acceptedQuantityKg?: number }
  ) => Promise<void>;
  recordPayment: (
    orderNumber: string,
    amount: number,
    method: PaymentRecord["method"],
    referenceId: string
  ) => Promise<void>;
  updateBusinessProfile: (profile: BuyerBusinessProfile) => Promise<boolean>;
  markNotificationsRead: () => Promise<void>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const BuyerPortalContext = createContext<BuyerPortalContextValue | null>(null);

const STAGE_TO_BADGE: Record<OrderStage, PurchaseOrder["statusBadge"]> = {
  "Offer accepted": "Collection scheduled",
  "Purchase order confirmed": "Collection scheduled",
  "Harvest scheduled": "Scheduled",
  "Shrimp collected": "In Transit",
  "Quality and weight confirmed": "In Transit",
  "Payment completed": "Completed",
};

function makeId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}`;
}

export function BuyerPortalProvider({
  user,
  initialWorkspace,
  children,
}: {
  user: SessionUser;
  initialWorkspace: BuyerWorkspaceState;
  children: React.ReactNode;
}) {
  const [lang, setLang] = useState<BuyerLang>("en");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Andhra Pradesh");
  const [selectedRange, setSelectedRange] = useState("Last 30 Days");
  const [workspace, setWorkspace] = useState<BuyerWorkspaceState>(initialWorkspace);
  const [savingWorkspace, setSavingWorkspace] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const toggleLang = () => setLang((prev) => (prev === "en" ? "te" : "en"));

  const persistWorkspace = async (
    next: BuyerWorkspaceState,
    syncUserProfile = false
  ): Promise<boolean> => {
    setWorkspace(next);
    setSavingWorkspace(true);
    try {
      const res = await fetch("/api/buyer/workspace", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workspace: next, syncUserProfile }),
      });
      return res.ok;
    } catch {
      return false;
    } finally {
      setSavingWorkspace(false);
    }
  };

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_HARVEST_LISTINGS.filter((lot) => {
      const matchesLoc =
        selectedLocation === "All Andhra Pradesh" ||
        lot.district.toLowerCase().includes(selectedLocation.toLowerCase());
      const matchesQuery =
        !q ||
        lot.farmName.toLowerCase().includes(q) ||
        lot.district.toLowerCase().includes(q) ||
        `${lot.estCountPerKg} count`.includes(q) ||
        `${lot.estQuantityKg}`.includes(q) ||
        lot.species.toLowerCase().includes(q);
      return matchesLoc && matchesQuery;
    });
  }, [selectedLocation, searchQuery]);

  const toggleSaveListing = async (listingId: string) => {
    const exists = workspace.savedListingIds.includes(listingId);
    const nextIds = exists
      ? workspace.savedListingIds.filter((id) => id !== listingId)
      : [...workspace.savedListingIds, listingId];
    await persistWorkspace({ ...workspace, savedListingIds: nextIds });
    showToast(exists ? "Removed from Saved Harvests." : "Saved to Harvest Bookmarks.");
  };

  const submitOffer = async (payload: SubmitOfferPayload): Promise<BuyerOffer> => {
    const grossValue = Math.round(payload.quantityKg * payload.offeredPricePerKg);
    const farmerNetRealization = Math.max(
      0,
      grossValue -
        payload.sellerDeductions -
        (payload.transportPaidBy === "Farmer"
          ? payload.transportCharges
          : payload.transportPaidBy === "Split"
            ? Math.round(payload.transportCharges / 2)
            : 0)
    );
    const buyerTransportShare =
      payload.transportPaidBy === "Buyer"
        ? payload.transportCharges
        : payload.transportPaidBy === "Split"
          ? Math.round(payload.transportCharges / 2)
          : 0;

    const buyerLandedCost =
      grossValue -
      payload.sellerDeductions +
      buyerTransportShare +
      payload.buyerHandlingCharges;
    const effectiveCostPerKg =
      payload.quantityKg > 0
        ? Math.round((buyerLandedCost / payload.quantityKg) * 100) / 100
        : payload.offeredPricePerKg;

    const newOffer: BuyerOffer = {
      id: makeId("offer"),
      listingId: payload.listing.id,
      farmName: payload.listing.farmName,
      district: `${payload.listing.district}, AP`,
      pondLabel: payload.listing.pondLabel,
      species: "Vannamei",
      countPerKg: payload.listing.estCountPerKg,
      requiredCountRange: payload.requiredCountRange,
      quantityKg: payload.quantityKg,
      offeredPricePerKg: payload.offeredPricePerKg,
      transportPaidBy: payload.transportPaidBy,
      transportCharges: payload.transportCharges,
      sellerDeductions: payload.sellerDeductions,
      buyerHandlingCharges: payload.buyerHandlingCharges,
      paymentTerms: payload.paymentTerms,
      collectionDate: payload.collectionDate,
      quantityTolerance: payload.quantityTolerance,
      qualityRequirements: payload.qualityRequirements,
      rejectionConditions: payload.rejectionConditions,
      deductionBreakdown: payload.deductionBreakdown,
      offerExpiry: payload.offerExpiry,
      additionalTerms: payload.additionalTerms,
      grossValue,
      farmerNetRealization,
      buyerLandedCost,
      effectiveCostPerKg,
      status: "Pending",
      createdAt: "Today",
      revisions: [
        {
          id: makeId("rev"),
          actor: "Buyer",
          timestamp: "Today · Just now",
          pricePerKg: payload.offeredPricePerKg,
          quantityKg: payload.quantityKg,
          note: "Structured procurement offer submitted.",
        },
      ],
    };

    const nextWorkspace: BuyerWorkspaceState = {
      ...workspace,
      offers: [newOffer, ...workspace.offers],
      notifications: [
        {
          id: makeId("notif"),
          title: `Offer submitted to ${payload.listing.farmName}`,
          subtitle: `${payload.quantityKg.toLocaleString("en-IN")} kg @ ₹${payload.offeredPricePerKg}/kg`,
          category: "Offer",
          read: false,
          timeLabel: "Just now",
          href: `/buyer/offers/${newOffer.id}`,
        },
        ...workspace.notifications,
      ],
    };

    await persistWorkspace(nextWorkspace);
    showToast(`Purchase offer sent to ${payload.listing.farmName}.`);
    return newOffer;
  };

  const acceptCounterOffer = async (offerId: string) => {
    const target = workspace.offers.find((o) => o.id === offerId);
    if (!target) return;

    const updatedOffer: BuyerOffer = {
      ...target,
      status: "Accepted",
      revisions: [
        ...target.revisions,
        {
          id: makeId("rev"),
          actor: "Buyer",
          timestamp: "Just now",
          pricePerKg: target.offeredPricePerKg,
          quantityKg: target.quantityKg,
          note: "Counter offer accepted. Purchase Order generated.",
        },
      ],
    };

    const orderNum = `Order #ODR-${Math.floor(1100 + Math.random() * 899)}`;
    const newOrder: PurchaseOrder = {
      id: makeId("ord"),
      orderNumber: orderNum,
      offerId: target.id,
      listingId: target.listingId,
      farmName: target.farmName,
      district: target.district,
      species: target.species,
      countPerKg: target.countPerKg,
      agreedQuantityKg: target.quantityKg,
      agreedPricePerKg: target.offeredPricePerKg,
      collectionDate: target.collectionDate,
      grossValue: target.grossValue,
      buyerCharges: target.transportCharges + target.buyerHandlingCharges,
      finalPayableAmount: target.farmerNetRealization,
      paidAmount: 0,
      pendingAmount: target.farmerNetRealization,
      dueDate: "15 Dec 2026",
      stage: "Purchase order confirmed",
      statusBadge: "Collection scheduled",
      invoiceNumber: `INV-AQS-${Math.floor(1100 + Math.random() * 899)}`,
      qualityNotes: target.qualityRequirements,
    };

    await persistWorkspace({
      ...workspace,
      offers: workspace.offers.map((o) => (o.id === offerId ? updatedOffer : o)),
      orders: [newOrder, ...workspace.orders],
      notifications: [
        {
          id: makeId("notif"),
          title: `${orderNum} generated`,
          subtitle: `${target.farmName} · ${target.quantityKg.toLocaleString("en-IN")} kg`,
          category: "Order",
          read: false,
          timeLabel: "Just now",
          href: "/buyer/orders",
        },
        ...workspace.notifications,
      ],
    });
    showToast(`Accepted & generated ${orderNum}.`);
  };

  const sendCounterOffer = async (
    offerId: string,
    newPricePerKg: number,
    newQuantityKg: number,
    note: string
  ) => {
    const target = workspace.offers.find((o) => o.id === offerId);
    if (!target) return;

    const grossValue = Math.round(newQuantityKg * newPricePerKg);
    const farmerNetRealization = Math.max(0, grossValue - target.sellerDeductions);
    const buyerLandedCost =
      farmerNetRealization + target.transportCharges + target.buyerHandlingCharges;
    const effectiveCostPerKg =
      newQuantityKg > 0
        ? Math.round((buyerLandedCost / newQuantityKg) * 100) / 100
        : newPricePerKg;

    const updated: BuyerOffer = {
      ...target,
      offeredPricePerKg: newPricePerKg,
      quantityKg: newQuantityKg,
      grossValue,
      farmerNetRealization,
      buyerLandedCost,
      effectiveCostPerKg,
      status: "Pending",
      revisions: [
        ...target.revisions,
        {
          id: makeId("rev"),
          actor: "Buyer",
          timestamp: "Just now",
          pricePerKg: newPricePerKg,
          quantityKg: newQuantityKg,
          note: note.trim() || "Revised buyer offer submitted.",
        },
      ],
    };

    await persistWorkspace({
      ...workspace,
      offers: workspace.offers.map((o) => (o.id === offerId ? updated : o)),
    });
    showToast("Counter revision sent to farmer.");
  };

  const cancelOffer = async (offerId: string) => {
    await persistWorkspace({
      ...workspace,
      offers: workspace.offers.map((o) =>
        o.id === offerId ? { ...o, status: "Rejected" } : o
      ),
    });
    showToast("Offer marked as closed.");
  };

  const createRequirement = async (
    payload: CreateRequirementPayload
  ): Promise<PurchaseRequirement> => {
    const newReq: PurchaseRequirement = {
      id: makeId("req"),
      ...payload,
      status: "Open",
      createdAt: "Today",
    };

    await persistWorkspace({
      ...workspace,
      requirements: [newReq, ...workspace.requirements],
      notifications: [
        {
          id: makeId("notif"),
          title: `Requirement published: ${payload.requiredQuantityKg.toLocaleString("en-IN")} kg`,
          subtitle: `${payload.minCountPerKg}–${payload.maxCountPerKg} count · Matching farms scanned`,
          category: "Harvest",
          read: false,
          timeLabel: "Just now",
          href: "/buyer/requirements",
        },
        ...workspace.notifications,
      ],
    });
    showToast("Procurement requirement published & matched with farms.");
    return newReq;
  };

  const advanceOrderStage = async (
    orderId: string,
    stage: OrderStage,
    extras?: { transporter?: string; vehicleNumber?: string; acceptedQuantityKg?: number }
  ) => {
    await persistWorkspace({
      ...workspace,
      orders: workspace.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        return {
          ...ord,
          stage,
          statusBadge: STAGE_TO_BADGE[stage],
          transporter: extras?.transporter ?? ord.transporter,
          vehicleNumber: extras?.vehicleNumber ?? ord.vehicleNumber,
          acceptedQuantityKg: extras?.acceptedQuantityKg ?? ord.acceptedQuantityKg,
        };
      }),
    });
    showToast(`Order updated to "${stage}".`);
  };

  const recordPayment = async (
    orderNumber: string,
    amount: number,
    method: PaymentRecord["method"],
    referenceId: string
  ) => {
    const targetOrder = workspace.orders.find((o) => o.orderNumber === orderNumber);
    if (!targetOrder || amount <= 0) return;

    const payment: PaymentRecord = {
      id: makeId("pay"),
      orderNumber,
      farmName: targetOrder.farmName,
      amount,
      method,
      referenceId: referenceId.trim() || `TXN-${Date.now().toString().slice(-8)}`,
      paidDate: "Today",
      status: "Paid",
    };

    const nextOrders = workspace.orders.map((ord) => {
      if (ord.orderNumber !== orderNumber) return ord;
      const nextPaid = Math.min(ord.finalPayableAmount, ord.paidAmount + amount);
      const nextPending = Math.max(0, ord.finalPayableAmount - nextPaid);
      const fullyPaid = nextPending === 0;
      return {
        ...ord,
        paidAmount: nextPaid,
        pendingAmount: nextPending,
        stage: fullyPaid ? ("Payment completed" as OrderStage) : ord.stage,
        statusBadge: fullyPaid ? ("Completed" as const) : ord.statusBadge,
      };
    });

    await persistWorkspace({
      ...workspace,
      orders: nextOrders,
      payments: [payment, ...workspace.payments],
    });
    showToast(`Recorded ₹${amount.toLocaleString("en-IN")} payment for ${orderNumber}.`);
  };

  const updateBusinessProfile = async (
    profile: BuyerBusinessProfile
  ): Promise<boolean> => {
    const ok = await persistWorkspace({ ...workspace, profile }, true);
    showToast(
      ok
        ? "Business profile saved to AquaSphere DB."
        : "Unable to update business profile."
    );
    return ok;
  };

  const markNotificationsRead = async () => {
    await persistWorkspace({
      ...workspace,
      notifications: workspace.notifications.map((n) => ({ ...n, read: true })),
    });
  };

  return (
    <BuyerPortalContext.Provider
      value={{
        user,
        lang,
        isTelugu: lang === "te",
        toggleLang,
        sidebarCollapsed,
        setSidebarCollapsed,
        searchQuery,
        setSearchQuery,
        selectedLocation,
        setSelectedLocation,
        selectedRange,
        setSelectedRange,
        listings: DEMO_HARVEST_LISTINGS,
        filteredListings,
        workspace,
        savingWorkspace,
        toggleSaveListing,
        submitOffer,
        acceptCounterOffer,
        sendCounterOffer,
        cancelOffer,
        createRequirement,
        advanceOrderStage,
        recordPayment,
        updateBusinessProfile,
        markNotificationsRead,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </BuyerPortalContext.Provider>
  );
}

export function useBuyerPortal() {
  const ctx = useContext(BuyerPortalContext);
  if (!ctx) {
    throw new Error("useBuyerPortal must be used inside BuyerPortalProvider");
  }
  return ctx;
}
