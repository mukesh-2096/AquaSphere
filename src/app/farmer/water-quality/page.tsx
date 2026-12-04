"use client";

import React from "react";
import { WaterQuality } from "@/components/farmer/dashboard/WaterQuality";
import { ActivePonds } from "@/components/farmer/dashboard/ActivePonds";

export default function FarmerWaterQualityPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Water Quality
        </h1>
        <p className="text-sm text-slate-600">
          MPEDA-aligned water quality tracking with configurable threshold alerts.
        </p>
      </div>
      <ActivePonds />
      <WaterQuality />
    </div>
  );
}
