"use client";

import React from "react";
import Link from "next/link";
import { Globe, HelpCircle, User } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";

export default function FarmerSettingsPage() {
  const { isTelugu, toggleLang, user } = useFarmerPortal();

  return (
    <div className="mx-auto max-w-[960px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
          Settings &amp; Support
        </h1>
        <p className="text-sm text-slate-600">
          Manage your language preference, account profile, and support resources.
        </p>
      </div>

      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white px-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-[#0891B2]" />
            <div>
              <p className="text-sm font-bold text-[#0B2545]">Dashboard Language</p>
              <p className="text-xs text-slate-500">
                Switch between English and తెలుగు (Telugu) labels
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full bg-[#ECFEFF] px-4 py-2 text-xs font-bold text-[#0891B2] hover:bg-[#0891B2] hover:text-white cursor-pointer"
          >
            {isTelugu ? "Switch to English" : "తెలుగులోకి మార్చండి"}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-[#0F766E]" />
            <div>
              <p className="text-sm font-bold text-[#0B2545]">
                Farmer Account ({user.fullName})
              </p>
              <p className="text-xs text-slate-500">
                {user.orgName} • {user.district}
              </p>
            </div>
          </div>
          <Link
            href="/dashboard/profile"
            className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-[#0B2545] hover:border-[#0891B2]"
          >
            Edit My Profile
          </Link>
        </div>

        <div id="help" className="flex items-start gap-3 py-5">
          <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0891B2]" />
          <div>
            <p className="text-sm font-bold text-[#0B2545]">Help &amp; Guidance</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Water-quality thresholds and crop financial projections shown in this portal are
              illustrative demonstration data aligned with MPEDA shrimp-farming record practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
