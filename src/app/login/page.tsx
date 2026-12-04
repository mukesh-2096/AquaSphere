"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  KeyRound,
  Loader2,
  Phone,
  RefreshCw,
} from "lucide-react";
import { LanguageProvider } from "@/components/ui/LanguageContext";
import { Navbar } from "@/components/landing/Navbar";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [maskedPhone, setMaskedPhone] = useState("");
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const sendLoginOtp = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "login",
          phone,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        maskedPhone?: string;
        devOtp?: string;
      };

      if (!res.ok) {
        setError(data.error || "Unable to send OTP.");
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

  const handleSendSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendLoginOtp();
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "login",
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
    <LanguageProvider>
      <div className="min-h-screen bg-gradient-to-b from-[#ECFEFF]/85 via-white to-white text-[#0B2545]">
        <Navbar ctaLabel="Register now" ctaHref="/register" alwaysSolid />

        <main className="mx-auto flex min-h-screen max-w-[460px] items-center px-4 pt-28 pb-12 sm:pt-32">
          <div className="w-full">
            {step === "otp" ? (
              <form onSubmit={handleVerifySubmit} className="space-y-6">
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("phone");
                      setOtp("");
                      setError(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:underline cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Change mobile number</span>
                  </button>
                  <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#0B2545]">
                    Enter login OTP
                  </h1>
                  <p className="mt-1.5 text-sm text-slate-600">
                    We sent a 6-digit verification code to{" "}
                    <strong className="text-[#0B2545]">{maskedPhone}</strong>.
                  </p>
                </div>

                {devOtpHint && (
                  <div className="rounded-xl border border-[#0891B2]/30 bg-[#ECFEFF] px-4 py-3 text-xs text-[#0B2545]">
                    <strong className="text-[#0891B2]">Local Dev OTP Preview:</strong>{" "}
                    <span className="font-mono text-sm font-extrabold tracking-widest">
                      {devOtpHint}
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
                  <label htmlFor="login-otp" className="block text-xs font-bold text-slate-700">
                    6-Digit OTP
                  </label>
                  <div className="relative mt-2">
                    <KeyRound className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0891B2]" />
                    <input
                      id="login-otp"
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
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2545] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0891B2] disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify &amp; Go to Dashboard</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs text-slate-600">
                  <span>Didn&apos;t receive the SMS?</span>
                  <button
                    type="button"
                    disabled={cooldown > 0 || loading}
                    onClick={sendLoginOtp}
                    className="inline-flex items-center gap-1.5 font-bold text-[#0891B2] hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>{cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}</span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSendSubmit} className="space-y-6">
                <div className="border-b border-slate-200/80 pb-5">
                  <span className="text-xs font-bold tracking-wider text-[#0891B2] uppercase">
                    OTP Sign In
                  </span>
                  <h1 className="mt-1.5 font-heading text-3xl font-extrabold text-[#0B2545]">
                    Sign in to AquaSphere
                  </h1>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Enter your registered mobile number to receive a verification OTP.
                  </p>
                </div>

                {error && (
                  <div className="flex items-start justify-between gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                    {error.includes("register first") && (
                      <Link href="/register" className="shrink-0 font-bold underline">
                        Register
                      </Link>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="login-phone" className="block text-xs font-bold text-slate-700">
                    Registered Mobile Number
                  </label>
                  <div className="mt-1.5 flex overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] transition focus-within:border-[#0891B2] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#0891B2]/10">
                    <span className="inline-flex items-center gap-1.5 border-r border-slate-200 bg-slate-100/80 px-3 text-xs font-bold text-slate-700">
                      <Phone className="h-3.5 w-3.5 text-[#0891B2]" />
                      +91
                    </span>
                    <input
                      id="login-phone"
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

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2545] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0891B2] disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Login OTP</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="border-t border-slate-200/80 pt-5 text-center text-sm text-slate-600">
                  New to AquaSphere?{" "}
                  <Link href="/register" className="font-bold text-[#0891B2] hover:underline">
                    Register now →
                  </Link>
                </p>
              </form>
            )}
          </div>
        </main>
      </div>
    </LanguageProvider>
  );
}
