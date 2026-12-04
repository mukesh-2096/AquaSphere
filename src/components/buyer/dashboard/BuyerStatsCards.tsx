"use client";

import React from "react";
import Link from "next/link";
import {
  Box,
  Handshake,
  IndianRupee,
  ShoppingBasket,
} from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";

export function BuyerStatsCards() {
  const { filteredListings, workspace } = useBuyerPortal();

  const pendingOffers = workspace.offers.filter((o) => o.status === "Pending").length;
  const counteredOffers = workspace.offers.filter(
    (o) => o.status === "Countered"
  ).length;
  const activeOffersTotal = pendingOffers + counteredOffers;

  const ordersKgTotal = workspace.orders.reduce(
    (sum, o) => sum + o.agreedQuantityKg,
    0
  );
  const totalPurchaseValue = workspace.orders.reduce(
    (sum, o) => sum + o.grossValue,
    0
  );
  const avgPricePerKg =
    ordersKgTotal > 0 ? Math.round(totalPurchaseValue / ordersKgTotal) : 420;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* 1. Active Listings */}
      <Link
        href="/buyer/marketplace"
        className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition hover:border-[#0891B2]/50 hover:shadow-sm"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ECFEFF] text-[#0891B2]">
            <ShoppingBasket className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-500">Active Listings</p>
            <p className="font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
              {filteredListings.length}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-[#16A34A]">
              ▲ +12% vs last 30 days
            </p>
          </div>
        </div>
      </Link>

      {/* 2. My Active Offers */}
      <Link
        href="/buyer/offers"
        className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition hover:border-[#0891B2]/50 hover:shadow-sm"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-[#16A34A]">
            <Handshake className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-500">My Active Offers</p>
            <p className="font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
              {activeOffersTotal}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
              {pendingOffers} pending · {counteredOffers} countered
            </p>
          </div>
        </div>
      </Link>

      {/* 3. Confirmed Orders */}
      <Link
        href="/buyer/orders"
        className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition hover:border-[#0891B2]/50 hover:shadow-sm"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Box className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-500">Confirmed Orders</p>
            <p className="font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
              {workspace.orders.length}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500 tabular-nums">
              {ordersKgTotal.toLocaleString("en-IN")} kg total
            </p>
          </div>
        </div>
      </Link>

      {/* 4. Total Purchase Value */}
      <Link
        href="/buyer/payments"
        className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition hover:border-[#0891B2]/50 hover:shadow-sm"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-[#D97706]">
            <IndianRupee className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Total Purchase Value
            </p>
            <p className="font-heading text-2xl font-extrabold text-[#0B2545] tabular-nums">
              ₹{totalPurchaseValue.toLocaleString("en-IN")}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-[#16A34A] tabular-nums">
              ▲ +18% · Avg ₹{avgPricePerKg}/kg
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}
