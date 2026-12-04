"use client";

import React, { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Droplets,
  KeyRound,
  Loader2,
  MapPin,
  Phone,
  RefreshCw,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  User,
} from "lucide-react";
import { LanguageProvider } from "@/components/ui/LanguageContext";
import { Navbar } from "@/components/landing/Navbar";
import { cn } from "@/lib/utils";

type RoleType = "farmer" | "buyer";

const DISTRICTS = [
  "West Godavari (Bhimavaram)",
  "Nellore",
  "East Godavari (Amalapuram / Kakinada)",
  "Krishna (Machilipatnam)",
  "Prakasam (Ongole)",
  "Guntur / Bapatla",
  "Other Coastal District",
];

const FARMER_HIGHLIGHTS = [
  {
    icon: Droplets,
    title: "60-second daily pond logs",
    desc: "Record feed, water quality, and sampling weights without complex spreadsheets.",
  },
  {
    icon: BarChart3,
    title: "Live production cost per kg",
    desc: "See your real break-even price as feed, seed, power, and labour costs add up.",
  },
  {
    icon: Scale,
    title: "Compare net buyer proceeds",
    desc: "Evaluate offers after transport, deductions, and payment terms — not just quoted rates.",
  },
];

const BUYER_HIGHLIGHTS = [
  {
    icon: ShoppingBag,
    title: "Discover upcoming harvests early",
    desc: "Filter Vannamei lots across Andhra Pradesh by count size, tonnage, and harvest window.",
  },
  {
    icon: CheckCircle2,
    title: "Inspect transparent pond history",
    desc: "Review Days of Culture (DOC), seed source, and water-quality summaries before bidding.",
  },
  {
    icon: Building2,
    title: "Structured offers & order tracking",
    desc: "Submit clear pricing with logistics and payment terms, and track weighment smoothly.",
  },
];

const BUYER_CATEGORIES = [
  "Processing company",
  "Exporter",
  "Seafood wholesaler",
  "Individual trader",
  "Retail distributor",
  "Procurement agent",
];

function RegisterExperience() {
  const router = useRouter();
  const params = useSearchParams();
  const initialRole: RoleType = params.get("role") === "buyer" ? "buyer" : "farmer";

  const [role, setRole] = useState<RoleType>(initialRole);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [orgName, setOrgName] = useState("");
  const [district, setDistrict] = useState(DISTRICTS[0]);
  const [farmCount, setFarmCount] = useState("1–2 Farms");
  const [buyerType, setBuyerType] = useState(BUYER_CATEGORIES[0]);

  // OTP Step State
  const [step, setStep] = useState<"details" | "otp">("details");
  const [otp, setOtp] = useState("");
  const [maskedPhone, setMaskedPhone] = useState("");
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFarmer = role === "farmer";
  const highlights = isFarmer ? FARMER_HIGHLIGHTS : BUYER_HIGHLIGHTS;

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const sendOtp = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "register",
          role,
          fullName,
          phone,
          orgName,
          district,
          farmCount: isFarmer ? farmCount : undefined,
          buyerType: !isFarmer ? buyerType : undefined,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        maskedPhone?: string;
        devOtp?: string;
      };

      if (!res.ok) {
        setError(data.error || "Unable to send OTP. Please check your details.");
        return;
      }

      setMaskedPhone(data.maskedPhone || phone);
      setDevOtpHint(data.devOtp || null);
      setCooldown(30);
      setStep("otp");
    } catch {
      setError("Network error while sending OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendOtp();
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "register",
          phone,
          otp,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        redirectTo?: string;
      };

      if (!res.ok || !data.redirectTo) {
        setError(data.error || "Invalid or expired OTP.");
        return;
      }

      router.push(data.redirectTo);
      router.refresh();
    } catch {
      setError("Network error while verifying OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col bg-white">
      {/* Open-Canvas Top Onboarding Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#ECFEFF]/85 via-white to-white pt-28 pb-12 sm:pt-32 sm:pb-16">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
          {step === "otp" ? (
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              onSubmit={handleVerifyOtp}
              className="mx-auto max-w-[480px] space-y-6 py-4"
            >
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setStep("details");
                    setOtp("");
                    setError(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Edit registration details</span>
                </button>
                <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#0B2545]">
                  Verify your mobile number
                </h1>
                <p className="mt-1.5 text-sm text-slate-600">
                  Enter the 6-digit OTP sent to{" "}
                  <strong className="text-[#0B2545]">{maskedPhone}</strong> to create your{" "}
                  <strong className="text-[#0B2545]">
                    {isFarmer ? "Farmer" : "Buyer"}
                  </strong>{" "}
                  account.
                </p>
              </div>

              {devOtpHint && (
                <div className="rounded-xl border border-[#0891B2]/30 bg-[#ECFEFF] px-4 py-3 text-xs text-[#0B2545]">
                  <strong className="text-[#0891B2]">Local Dev OTP Preview:</strong>{" "}
                  <span className="font-mono text-sm font-extrabold tracking-widest">
                    {devOtpHint}
                  </span>{" "}
                  <span className="block pt-0.5 text-[11px] text-slate-600">
                    (Message Central keys not configured in .env.local yet — add
                    MESSAGE_CENTRAL_CUSTOMER_ID &amp; MESSAGE_CENTRAL_KEY for live SMS.)
                  </span>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label htmlFor="reg-otp" className="block text-xs font-bold text-slate-700">
                  6-Digit Verification OTP
                </label>
                <div className="relative mt-2">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0891B2]" />
                  <input
                    id="reg-otp"
                    required
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    autoFocus
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="••••••"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3.5 pr-4 pl-11 text-center font-mono text-2xl font-extrabold tracking-[0.45em] text-[#0B2545] transition focus:border-[#0891B2] focus:bg-white focus:ring-3 focus:ring-[#0891B2]/10 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || otp.length < 4}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2545] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0891B2] disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verifying OTP...</span>
                  </>
                ) : (
                  <>
                    <span>Verify &amp; Create Account</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs text-slate-600">
                <span>Didn&apos;t receive the SMS?</span>
                <button
                  type="button"
                  disabled={cooldown > 0 || loading}
                  onClick={sendOtp}
                  className="inline-flex items-center gap-1.5 font-bold text-[#0891B2] hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>{cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}</span>
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleDetailsSubmit}
              className="space-y-7"
            >
              {/* Header + Inline Pill Role Switcher */}
              <div className="flex flex-col justify-between gap-5 border-b border-slate-200/80 pb-6 md:flex-row md:items-end">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#0891B2] uppercase">
                    Get Started • OTP Verified
                  </span>
                  <h1 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
                    Create your account
                  </h1>
                  <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                    Join AquaSphere to manage ponds or source Vannamei harvests directly.
                  </p>
                </div>

                {/* Clean Pill Segmented Toggle */}
                <div
                  className="inline-flex shrink-0 rounded-full border border-slate-200 bg-slate-100/90 p-1"
                  role="tablist"
                  aria-label="Select account role"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isFarmer}
                    onClick={() => {
                      setRole("farmer");
                      setError(null);
                    }}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm cursor-pointer",
                      isFarmer
                        ? "bg-[#0B2545] text-white shadow-xs"
                        : "text-slate-600 hover:text-[#0B2545]"
                    )}
                  >
                    <Sprout className="h-4 w-4" />
                    <span>Shrimp Farmer</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isFarmer}
                    onClick={() => {
                      setRole("buyer");
                      setError(null);
                    }}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm cursor-pointer",
                      !isFarmer
                        ? "bg-[#0B2545] text-white shadow-xs"
                        : "text-slate-600 hover:text-[#0B2545]"
                    )}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Harvest Buyer</span>
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                  {error.includes("already registered") && (
                    <Link href="/login" className="shrink-0 font-bold underline">
                      Go to Login
                    </Link>
                  )}
                </div>
              )}

              {/* Clean Open Form Fields Grid */}
              <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-fullname" className="block text-xs font-bold text-slate-700">
                    Your Full Name
                  </label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="reg-fullname"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={isFarmer ? "e.g., Srinivas Rao" : "e.g., Ramesh Kumar"}
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3 pr-3.5 pl-10 text-sm text-[#0B2545] transition focus:border-[#0891B2] focus:bg-white focus:ring-3 focus:ring-[#0891B2]/10 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-phone" className="block text-xs font-bold text-slate-700">
                    Mobile Number (for OTP)
                  </label>
                  <div className="relative mt-1.5 flex overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] transition focus-within:border-[#0891B2] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#0891B2]/10">
                    <span className="inline-flex items-center gap-1.5 border-r border-slate-200 bg-slate-100/80 px-3 text-xs font-bold text-slate-700">
                      <Phone className="h-3.5 w-3.5 text-[#0891B2]" />
                      +91
                    </span>
                    <input
                      id="reg-phone"
                      required
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98480 12345"
                      className="w-full bg-transparent px-3.5 py-3 text-sm text-[#0B2545] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-org" className="block text-xs font-bold text-slate-700">
                    {isFarmer ? "Farm Name" : "Company / Trading Name"}
                  </label>
                  <div className="relative mt-1.5">
                    <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="reg-org"
                      required
                      type="text"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder={
                        isFarmer ? "e.g., Sri Lakshmi Aqua Farm" : "e.g., Godavari Seafoods"
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3 pr-3.5 pl-10 text-sm text-[#0B2545] transition focus:border-[#0891B2] focus:bg-white focus:ring-3 focus:ring-[#0891B2]/10 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-district" className="block text-xs font-bold text-slate-700">
                    District / Coastal Belt
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      id="reg-district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3 pr-3.5 pl-10 text-sm text-[#0B2545] transition focus:border-[#0891B2] focus:bg-white focus:ring-3 focus:ring-[#0891B2]/10 focus:outline-none"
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

              {/* Clean Segmented Choice Row */}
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
                              : "border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-slate-300"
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
                              : "border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-slate-300"
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Bar */}
              <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <ShieldCheck className="h-4 w-4 text-[#0F766E]" />
                    <span>
                      {isFarmer
                        ? "Free for farmers • Verified via mobile OTP"
                        : "Verified buyer onboarding • Mobile OTP required"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Already registered?{" "}
                    <Link href="/login" className="font-bold text-[#0891B2] hover:underline">
                      Go to Login →
                    </Link>
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2545] px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0891B2] active:scale-[0.98] disabled:opacity-60 sm:w-auto cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>Send OTP &amp; Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </div>
      </section>

      {/* Full-Width Below-Form Role Benefits Section */}
      <section className="relative overflow-hidden bg-[#0B2545] py-14 text-white sm:py-16">
        <Image
          src="/images/Aerial view of Vannamei shrimp aquaculture pond with aerators at sunrise.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B2545]/92 via-[#0B2545]/88 to-[#0B2545]/95"
          aria-hidden="true"
        />

        <motion.div
          key={role}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#5EEAD4] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
                {isFarmer ? "For Vannamei Shrimp Farmers" : "For Seafood Buyers & Processors"}
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold sm:text-3xl">
                {isFarmer
                  ? "Start managing your ponds with clarity."
                  : "Source verified Vannamei harvests directly."}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {isFarmer
                  ? "Keep your daily pond records, crop expenses, and buyer offers connected in one place."
                  : "Discover upcoming shrimp harvests across Andhra Pradesh and submit transparent, structured offers."}
              </p>
            </div>

            <span className="shrink-0 text-xs font-semibold text-[#ECFEFF]/85">
              {isFarmer ? "English & తెలుగు • Mobile-First" : "Verified Lots • Direct Bidding"}
            </span>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#67E8F9]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-[#0B2545]">
        <Navbar ctaLabel="Go to Login" ctaHref="/login" alwaysSolid />
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-white pt-28 text-sm text-slate-500">
              Loading AquaSphere onboarding...
            </div>
          }
        >
          <RegisterExperience />
        </Suspense>
      </div>
    </LanguageProvider>
  );
}
