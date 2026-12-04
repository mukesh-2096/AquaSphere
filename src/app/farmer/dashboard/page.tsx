import React from "react";
import { WelcomeHeader } from "@/components/farmer/dashboard/WelcomeHeader";
import { StatsCards } from "@/components/farmer/dashboard/StatsCards";
import { QuickActions } from "@/components/farmer/dashboard/QuickActions";
import { ActivePonds } from "@/components/farmer/dashboard/ActivePonds";
import { WaterQuality } from "@/components/farmer/dashboard/WaterQuality";
import { GrowthChart } from "@/components/farmer/dashboard/GrowthChart";
import { ExpenseChart } from "@/components/farmer/dashboard/ExpenseChart";
import { ProfitOverview } from "@/components/farmer/dashboard/ProfitOverview";
import { BuyerOffers } from "@/components/farmer/dashboard/BuyerOffers";
import { RecentActivities } from "@/components/farmer/dashboard/RecentActivities";

export default function FarmerDashboardPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <WelcomeHeader />
      <StatsCards />
      <QuickActions />
      <ActivePonds />

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <WaterQuality />
        </div>
        <div className="xl:col-span-6">
          <GrowthChart />
        </div>
      </div>

      <ProfitOverview />

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <ExpenseChart />
        </div>
        <div className="xl:col-span-7">
          <BuyerOffers />
        </div>
      </div>

      <RecentActivities />
    </div>
  );
}
