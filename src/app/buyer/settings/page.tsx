"use client";

import React from "react";
import Link from "next/link";
import { Globe, HelpCircle, Settings } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";

export default function BuyerSettingsPage() {
  const { isTelugu, toggleLang, workspace } = useBuyerPortal();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Buyer Portal Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Customize language preferences, payment defaults, and procurement support.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-[#0891B2]" />
            <div>
              <p className="text-sm font-bold text-[#0B2545]">Interface Language</p>
              <p className="text-xs text-slate-500">
                Switch between English and Telugu (తెలుగు)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full bg-[#0891B2] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B2545] cursor-pointer"
          >
            {isTelugu ? "Switch to English" : "తెలుగుకు మార్చండి"}
          </button>
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <Settings className="h-5 w-5 text-[#0F766E]" />
            <div>
              <p className="text-sm font-bold text-[#0B2545]">
                Business Type &amp; Compliance
              </p>
              <p className="text-xs text-slate-500">
                Currently set to: {workspace.profile.buyerType}
              </p>
            </div>
          </div>
          <Link
            href="/buyer/profile"
            className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-[#0B2545] hover:border-[#0891B2]"
          >
            Edit Business Profile
          </Link>
        </div>

        <div className="flex items-start gap-3 pt-1">
          <HelpCircle className="mt-0.5 h-5 w-5 text-[#0891B2]" />
          <div className="text-xs text-slate-600">
            <p className="font-bold text-[#0B2545]">Procurement Desk Support</p>
            <p className="mt-1">
              AquaSphere facilitates direct farmer-buyer price discovery, crop traceability sharing, structured offer negotiations, and manual purchase order tracking across coastal Andhra Pradesh.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
