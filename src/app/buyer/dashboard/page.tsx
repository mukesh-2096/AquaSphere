import React from "react";
import { BuyerWelcomeHeader } from "@/components/buyer/dashboard/BuyerWelcomeHeader";
import { BuyerStatsCards } from "@/components/buyer/dashboard/BuyerStatsCards";
import { PriceTrendAndSizes } from "@/components/buyer/dashboard/PriceTrendAndSizes";
import { NewListingsAndOffers } from "@/components/buyer/dashboard/NewListingsAndOffers";
import { DeliveriesAndTraceability } from "@/components/buyer/dashboard/DeliveriesAndTraceability";

export default function BuyerDashboardPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <BuyerWelcomeHeader />
      <BuyerStatsCards />
      <PriceTrendAndSizes />
      <NewListingsAndOffers />
      <DeliveriesAndTraceability />
    </div>
  );
}
