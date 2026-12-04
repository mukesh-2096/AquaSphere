"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Camera,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

const DISTRICTS = [
  "West Godavari (Bhimavaram)",
  "Nellore",
  "East Godavari (Amalapuram / Kakinada)",
  "Krishna (Machilipatnam)",
  "Prakasam (Ongole)",
  "Guntur / Bapatla",
  "Other Coastal District",
];

const BUYER_CATEGORIES = [
  "Individual trader",
  "Seafood wholesaler",
  "Processing company",
  "Exporter",
  "Retail distributor",
  "Procurement agent",
];

export function ProfileClient({ user }: { user: SessionUser }) {
  const router = useRouter();
  const isFarmer = user.role === "farmer";
  const dashboardHref = isFarmer ? "/farmer/dashboard" : "/buyer/dashboard";

  const [fullName, setFullName] = useState(user.fullName);
  const [orgName, setOrgName] = useState(user.orgName);
  const [district, setDistrict] = useState(user.district);
  const [farmCount, setFarmCount] = useState(
    (user.farmCount || "1–2 Farms").replace(/Ponds/gi, "Farms")
  );
  const [buyerType, setBuyerType] = useState(user.buyerType || BUYER_CATEGORIES[0]);
  const [photoNoteOpen, setPhotoNoteOpen] = useState(false);

  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(null);
    setError(null);

    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          orgName,
          district,
          farmCount: isFarmer ? farmCount : undefined,
          buyerType: !isFarmer ? buyerType : undefined,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setError(data.error || "Unable to update profile.");
        return;
      }

      setSavedMsg("Profile updated and saved to AquaSphere.");
      router.refresh();
    } catch {
      setError("Network error while updating profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="pb-16">
      {/* Top Profile Banner */}
      <div className="relative h-36 overflow-hidden bg-[#0B2545] sm:h-44">
        <Image
          src="/images/Aerial view of Vannamei shrimp aquaculture pond with aerators at sunrise.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B2545]/90 via-[#0B2545]/70 to-[#0891B2]/60"
          aria-hidden="true"
        />
      </div>

      <div className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
        {/* Profile Avatar & Identity Header */}
        <div className="relative -mt-12 flex flex-col justify-between gap-5 border-b border-slate-200/80 pb-8 sm:-mt-14 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
            {/* Profile Icon Avatar Placeholder (Ready for Cloudinary upload later) */}
            <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
              <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#ECFEFF] to-[#BAE6FD] text-[#0B2545] shadow-lg">
                <User className="h-11 w-11 text-[#0891B2] sm:h-12 sm:w-12" />
              </div>
              <button
                type="button"
                onClick={() => setPhotoNoteOpen((prev) => !prev)}
                title="Profile photo upload coming soon"
                aria-label="Profile photo info"
                className="absolute right-0 bottom-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#0B2545] text-white shadow-sm transition hover:bg-[#0891B2] cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-heading text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                  {fullName || user.fullName}
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#0F766E]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{isFarmer ? "Shrimp Farmer" : "Harvest Buyer"}</span>
                </span>
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <span className="font-medium text-[#0B2545]">{orgName || user.orgName}</span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#0891B2]" />
                  {district}
                </span>
              </p>
              {photoNoteOpen && (
                <p className="mt-2 inline-block rounded-lg bg-[#ECFEFF] px-3 py-1 text-xs font-medium text-[#0891B2]">
                  Cloudinary profile photo upload will be enabled soon. Using default profile icon for now.
                </p>
              )}
            </div>
          </div>

          <Link
            href={dashboardHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-[#0B2545] shadow-xs transition hover:border-[#0891B2] hover:bg-[#ECFEFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {isFarmer ? "Farmer" : "Buyer"} Dashboard</span>
          </Link>
        </div>

        {/* 2-Column Open Editorial Layout */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Account Summary */}
          <aside className="space-y-6 lg:col-span-4">
            <div>
              <h2 className="font-heading text-sm font-extrabold tracking-wider text-slate-500 uppercase">
                Account Overview
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Your mobile number is verified via OTP and locked to your AquaSphere account.
              </p>
            </div>

            <dl className="divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
              <div className="py-3.5">
                <dt className="text-xs font-medium text-slate-500">Verified Mobile</dt>
                <dd className="mt-1 flex items-center gap-2 font-heading font-bold text-[#0B2545]">
                  <Phone className="h-3.5 w-3.5 text-[#0891B2]" />
                  <span>+91 {user.phone}</span>
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-slate-500">Account Role</dt>
                <dd className="mt-1 font-semibold text-[#0B2545]">
                  {isFarmer ? "Vannamei Shrimp Farmer" : "Seafood / Harvest Buyer"}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-slate-500">
                  {isFarmer ? "Active Farms" : "Buyer Category"}
                </dt>
                <dd className="mt-1 font-semibold text-[#0891B2]">
                  {isFarmer ? farmCount : buyerType}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-slate-500">Profile Picture</dt>
                <dd className="mt-1 text-xs text-slate-500">
                  Default icon active (Cloudinary upload coming soon)
                </dd>
              </div>
            </dl>
          </aside>

          {/* Right Column: Editable Profile Fields */}
          <div className="lg:col-span-8">
            {savedMsg && (
              <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-[#0F766E]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{savedMsg}</span>
              </div>
            )}

            {error && (
              <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0B2545]">
                  Edit Profile Details
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Update your name, farm or business name, and operating district.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="prof-name" className="block text-xs font-bold text-slate-700">
                    Full Name
                  </label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="prof-name"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pr-3.5 pl-10 text-sm text-[#0B2545] transition focus:border-[#0891B2] focus:ring-3 focus:ring-[#0891B2]/10 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="prof-org" className="block text-xs font-bold text-slate-700">
                    {isFarmer ? "Farm Name" : "Company / Trading Name"}
                  </label>
                  <div className="relative mt-1.5">
                    <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="prof-org"
                      required
                      type="text"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pr-3.5 pl-10 text-sm text-[#0B2545] transition focus:border-[#0891B2] focus:ring-3 focus:ring-[#0891B2]/10 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="prof-district" className="block text-xs font-bold text-slate-700">
                    District / Coastal Belt
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      id="prof-district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pr-3.5 pl-10 text-sm text-[#0B2545] transition focus:border-[#0891B2] focus:ring-3 focus:ring-[#0891B2]/10 focus:outline-none"
                    >
                      {DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                {isFarmer ? (
                  <div>
                    <span className="block text-xs font-bold text-slate-700">
                      Number of Active Farms
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2.5">
                      {["1–2 Farms", "3–5 Farms", "6+ Farms"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFarmCount(opt)}
                          className={cn(
                            "rounded-full border px-5 py-2 text-xs font-bold transition cursor-pointer sm:text-sm",
                            farmCount === opt
                              ? "border-[#0891B2] bg-[#ECFEFF] text-[#0891B2]"
                              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="block text-xs font-bold text-slate-700">
                      Buyer Category
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2.5">
                      {BUYER_CATEGORIES.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBuyerType(opt)}
                          className={cn(
                            "rounded-full border px-5 py-2 text-xs font-bold transition cursor-pointer sm:text-sm",
                            buyerType === opt
                              ? "border-[#0891B2] bg-[#ECFEFF] text-[#0891B2]"
                              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-200/80 pt-6">
                <Link
                  href={dashboardHref}
                  className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-[#0B2545] hover:bg-slate-50"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B2545] px-7 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0891B2] disabled:opacity-60 cursor-pointer"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{saving ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
