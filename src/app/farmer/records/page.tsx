"use client";

import React from "react";
import { QuickActions } from "@/components/farmer/dashboard/QuickActions";
import { RecentActivities } from "@/components/farmer/dashboard/RecentActivities";
import { WaterQuality } from "@/components/farmer/dashboard/WaterQuality";

export default function FarmerRecordsPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">Daily Records</h1>
        <p className="text-sm text-slate-600">
          Log daily water quality, feed, expenses, growth samples, and pond activities.
        </p>
      </div>
      <QuickActions />
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <WaterQuality />
        </div>
        <div className="xl:col-span-6">
          <RecentActivities />
        </div>
      </div>
    </div>
  );
}
