"use client";

import React, { useState } from "react";
import { Check, Droplets, Smartphone, Wifi, Zap } from "lucide-react";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/ui/LanguageContext";
import { cn } from "@/lib/utils";

const MOBILE_FEATURES = [
  {
    icon: Smartphone,
    title: "Installable web application",
    desc: "Works directly from your browser with app-like speed.",
  },
  {
    icon: Zap,
    title: "English and Telugu support",
    desc: "Switch languages effortlessly for comfortable daily logging.",
  },
  {
    icon: Wifi,
    title: "Fast and lightweight experience",
    desc: "Built to load reliably even on coastal mobile networks.",
  },
  {
    icon: Droplets,
    title: "Quick daily farm entries",
    desc: "Log feed, DO, pH, and expenses right from the pond bund.",
  },
];

type PhoneTab = "log" | "cost" | "offers";

export function MobileExperience() {
  const { copy, isTelugu } = useLanguage();
  const [phoneLang, setPhoneLang] = useState<"en" | "te">("te");
  const [phoneTab, setPhoneTab] = useState<PhoneTab>("log");
  const [savedEntry, setSavedEntry] = useState(false);

  return (
    <section className="bg-[#F8FAFC] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Open Feature Grid */}
          <FadeUp className="lg:col-span-6">
            <span
              className={cn(
                "text-xs font-bold tracking-[0.16em] text-[#0891B2] uppercase",
                isTelugu && "font-telugu"
              )}
            >
              {copy.mobile.eyebrow}
            </span>
            <h2
              className={cn(
                "mt-2 font-heading text-[30px] leading-[1.12] font-extrabold tracking-tight text-[#0B2545] sm:text-[44px]",
                isTelugu && "font-telugu"
              )}
            >
              {copy.mobile.heading}
            </h2>
            <p
              className={cn(
                "mt-3 text-base leading-relaxed text-slate-600 sm:text-lg",
                isTelugu && "font-telugu"
              )}
            >
              {copy.mobile.subheading}
            </p>

            {/* Open Borderless 2x2 Feature List */}
            <div className="mt-10 grid gap-x-8 gap-y-7 border-t border-slate-200/80 pt-8 sm:grid-cols-2">
              {MOBILE_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-[#0B2545]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeUp>

          {/* Right Interactive Smartphone Mockup */}
          <FadeUp delay={0.1} className="flex justify-center lg:col-span-6">
            <div className="w-full max-w-[350px] rounded-[38px] border-[8px] border-[#0B2545] bg-[#0B2545] p-2 shadow-2xl">
              <div className="overflow-hidden rounded-[28px] bg-[#F8FAFC]">
                {/* Phone Header */}
                <div className="bg-[#0B2545] px-4 pt-3 pb-4 text-white">
                  <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-semibold text-[#ECFEFF]/75 uppercase">
                        AquaSphere Mobile
                      </p>
                      <p className={cn("text-sm font-bold", phoneLang === "te" && "font-telugu")}>
                        {phoneLang === "te" ? "చెరువు #01 • వనామీ" : "Pond #01 • Vannamei"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPhoneLang((l) => (l === "te" ? "en" : "te"))}
                      className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-[#ECFEFF] hover:bg-white/25 cursor-pointer"
                    >
                      {phoneLang === "te" ? "English" : "తెలుగు"}
                    </button>
                  </div>

                  {/* Interactive Phone Mini Tabs */}
                  <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-white/10 p-1 text-[11px] font-semibold">
                    {(
                      [
                        { id: "log", en: "Daily Log", te: "నమోదు" },
                        { id: "cost", en: "Cost/kg", te: "ఖర్చు" },
                        { id: "offers", en: "Offers", te: "ఆఫర్లు" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setPhoneTab(t.id)}
                        className={cn(
                          "rounded-lg py-1.5 transition cursor-pointer",
                          phoneTab === t.id
                            ? "bg-white text-[#0B2545] shadow-xs"
                            : "text-white/80 hover:text-white",
                          phoneLang === "te" && "font-telugu"
                        )}
                      >
                        {phoneLang === "te" ? t.te : t.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Phone Content Area */}
                <div className="min-h-[275px] space-y-3 p-4">
                  {phoneTab === "log" && (
                    <>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-2xl bg-white p-3 shadow-xs">
                          <p
                            className={cn(
                              "text-[11px] text-slate-500",
                              phoneLang === "te" && "font-telugu"
                            )}
                          >
                            {phoneLang === "te" ? "అంచనా బయోమాస్" : "Est. Biomass"}
                          </p>
                          <p className="mt-1 font-heading text-lg font-extrabold text-[#0B2545] tabular-nums">
                            1,500 kg
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white p-3 shadow-xs">
                          <p
                            className={cn(
                              "text-[11px] text-slate-500",
                              phoneLang === "te" && "font-telugu"
                            )}
                          >
                            {phoneLang === "te" ? "ఆక్సిజన్ (DO)" : "Morning DO"}
                          </p>
                          <p className="mt-1 font-heading text-lg font-extrabold text-[#0F766E] tabular-nums">
                            5.4 mg/L
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white p-3.5 shadow-xs">
                        <p
                          className={cn(
                            "text-xs font-bold text-[#0B2545]",
                            phoneLang === "te" && "font-telugu"
                          )}
                        >
                          {phoneLang === "te"
                            ? "రోజువారీ నమోదు (Quick Entry)"
                            : "Quick Daily Entry"}
                        </p>
                        <div className="mt-2.5 space-y-2 text-xs">
                          <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2">
                            <span className={phoneLang === "te" ? "font-telugu" : ""}>
                              {phoneLang === "te" ? "నేటి మేత (Feed)" : "Morning Feed"}
                            </span>
                            <span className="font-bold text-[#0B2545]">62 kg</span>
                          </div>
                          <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2">
                            <span className={phoneLang === "te" ? "font-telugu" : ""}>
                              {phoneLang === "te" ? "లవణీయత (Salinity)" : "Salinity / pH"}
                            </span>
                            <span className="font-bold text-[#0891B2]">16 ppt • 7.9</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSavedEntry((s) => !s)}
                          className={cn(
                            "mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white transition cursor-pointer",
                            savedEntry ? "bg-[#0F766E]" : "bg-[#0891B2] hover:bg-[#0B2545]"
                          )}
                        >
                          {savedEntry ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{phoneLang === "te" ? "నమోదు సేవ్ అయింది" : "Log Saved"}</span>
                            </>
                          ) : (
                            <span>
                              {phoneLang === "te" ? "రోజువారీ లాగ్ సేవ్ చేయండి" : "Save Daily Log"}
                            </span>
                          )}
                        </button>
                      </div>
                    </>
                  )}

                  {phoneTab === "cost" && (
                    <div className="space-y-3">
                      <div className="rounded-2xl bg-white p-4 shadow-xs">
                        <p className={cn("text-xs text-slate-500", phoneLang === "te" && "font-telugu")}>
                          {phoneLang === "te" ? "అంచనా ఉత్పత్తి ఖర్చు" : "Est. Production Cost"}
                        </p>
                        <p className="mt-1 font-heading text-2xl font-extrabold text-[#0891B2] tabular-nums">
                          ₹296.67 / kg
                        </p>
                        <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Feed</span>
                            <span className="font-bold text-[#0B2545]">₹2,58,000</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Power & Diesel</span>
                            <span className="font-bold text-[#0B2545]">₹71,200</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Seed, Probiotics & Care</span>
                            <span className="font-bold text-[#0B2545]">₹1,15,800</span>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#ECFEFF] p-3.5 text-xs text-[#0B2545]">
                        <span className="font-bold text-[#0F766E]">Break-even target:</span>{" "}
                        ₹302.33/kg including harvest charges
                      </div>
                    </div>
                  )}

                  {phoneTab === "offers" && (
                    <div className="space-y-2.5">
                      <div className="rounded-2xl bg-[#0F766E] p-3.5 text-white shadow-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase opacity-80">
                            {phoneLang === "te" ? "అత్యధిక నికర ఆఫర్" : "Best Net Offer"}
                          </span>
                          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">
                            40/kg
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-bold">Buyer B</p>
                        <p className="mt-1 font-heading text-xl font-extrabold tabular-nums">
                          ₹6,29,000 net
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white p-3.5 shadow-xs">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#0B2545]">Buyer A</span>
                          <span className="font-bold text-slate-600 tabular-nums">
                            ₹6,26,500 net
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-500">
                          Higher deductions & transport cost
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
