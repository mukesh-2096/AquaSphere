"use client";

import React, { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Loader2,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { BUYER_TYPES } from "@/services/buyerDemoData";
import type { BuyerBusinessType } from "@/models/buyer";

export default function BuyerBusinessProfilePage() {
  const { user, workspace, updateBusinessProfile } = useBuyerPortal();
  const [form, setForm] = useState(workspace.profile);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const verifiedDocs = ["Mobile OTP Verified"];
      if (form.email.trim()) verifiedDocs.push("Business Email Recorded");
      if (form.gstin.trim()) verifiedDocs.push("GSTIN Submitted");
      if (form.fssaiLicense.trim()) verifiedDocs.push("FSSAI Submitted");
      if (form.mpedaRegistration.trim()) verifiedDocs.push("MPEDA Submitted");

      await updateBusinessProfile({ ...form, verifiedDocs });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Buyer Business Profile &amp; Verification
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage your business credentials, compliance registrations (GSTIN, FSSAI, MPEDA), and sourcing preferences.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-[#16A34A]">
          <ShieldCheck className="h-4 w-4" />
          Mobile Verified (+91 {user.phone})
        </span>
      </div>

      {/* Reviewed Documents Strip */}
      <div className="rounded-2xl border border-[#0891B2]/20 bg-[#ECFEFF]/50 p-4 text-xs">
        <p className="font-bold text-[#0B2545]">
          Document Verification Status:
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {workspace.profile.verifiedDocs.map((doc) => (
            <span
              key={doc}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-semibold text-[#0F766E] border border-emerald-200/70"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {doc}
            </span>
          ))}
        </div>
        <p className="mt-2 flex items-start gap-1.5 text-[11px] text-slate-500">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
          Badges indicate which documents have been provided for review; they do not guarantee financial performance.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Building2 className="h-4 w-4 text-[#0891B2]" />
          <h2 className="font-heading text-base font-extrabold text-[#0B2545]">
            Business &amp; Compliance Details
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Business / Company Name *
            </label>
            <input
              type="text"
              required
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium outline-none focus:border-[#0891B2]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Buyer Type *
            </label>
            <select
              value={form.buyerType}
              onChange={(e) =>
                setForm({
                  ...form,
                  buyerType: e.target.value as BuyerBusinessType,
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#0891B2]"
            >
              {BUYER_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="procurement@company.com"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0891B2]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              State &amp; District *
            </label>
            <input
              type="text"
              required
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0891B2]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Business Address *
            </label>
            <input
              type="text"
              required
              value={form.businessAddress}
              onChange={(e) =>
                setForm({ ...form, businessAddress: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0891B2]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              GSTIN (If applicable)
            </label>
            <input
              type="text"
              value={form.gstin}
              onChange={(e) => setForm({ ...form, gstin: e.target.value })}
              placeholder="37AABCU9603R1ZM"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm uppercase outline-none focus:border-[#0891B2]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Business Registration No.
            </label>
            <input
              type="text"
              value={form.businessRegistration}
              onChange={(e) =>
                setForm({ ...form, businessRegistration: e.target.value })
              }
              placeholder="CIN / MSME Udyam"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0891B2]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              FSSAI Licence No.
            </label>
            <input
              type="text"
              value={form.fssaiLicense}
              onChange={(e) => setForm({ ...form, fssaiLicense: e.target.value })}
              placeholder="14-digit FSSAI number"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0891B2]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              MPEDA Registration No.
            </label>
            <input
              type="text"
              value={form.mpedaRegistration}
              onChange={(e) =>
                setForm({ ...form, mpedaRegistration: e.target.value })
              }
              placeholder="Optional for exporters"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0891B2]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Preferred Shrimp Count
            </label>
            <input
              type="text"
              value={form.preferredCount}
              onChange={(e) =>
                setForm({ ...form, preferredCount: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0891B2]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0B2545]">
              Typical Purchase Quantity (kg)
            </label>
            <input
              type="number"
              value={form.typicalPurchaseQtyKg}
              onChange={(e) =>
                setForm({
                  ...form,
                  typicalPurchaseQtyKg: Number(e.target.value) || 0,
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-bold tabular-nums outline-none focus:border-[#0891B2]"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#0B2545] disabled:opacity-60 cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Save Business Profile
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
