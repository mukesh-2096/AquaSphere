"use client";

import React from "react";
import { RecentActivities } from "@/components/farmer/dashboard/RecentActivities";

export default function FarmerNotificationsPage() {
  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Notifications &amp; Tasks
        </h1>
        <p className="text-sm text-slate-600">
          Actionable pond reminders, sampling due dates, and incoming buyer offer alerts.
        </p>
      </div>
      <RecentActivities />
    </div>
  );
}
