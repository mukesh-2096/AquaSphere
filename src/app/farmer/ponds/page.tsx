"use client";

import React from "react";
import { ActivePonds } from "@/components/farmer/dashboard/ActivePonds";
import { WaterQuality } from "@/components/farmer/dashboard/WaterQuality";

export default function FarmerPondsPage() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Ponds &amp; Crops
        </h1>
        <p className="text-sm text-slate-600">
          Select any pond to view its active crop progress and latest water telemetry.
        </p>
      </div>
      <ActivePonds />
      <WaterQuality />
    </div>
  );
}
