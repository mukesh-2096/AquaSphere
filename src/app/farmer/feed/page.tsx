"use client";

import React from "react";
import { QuickActions } from "@/components/farmer/dashboard/QuickActions";
import { RecentActivities } from "@/components/farmer/dashboard/RecentActivities";

export default function FarmerFeedPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Feed Management
        </h1>
        <p className="text-sm text-slate-600">
          Log daily feeding schedules and review feeding activity history across your ponds.
        </p>
      </div>
      <QuickActions />
      <RecentActivities />
    </div>
  );
}
