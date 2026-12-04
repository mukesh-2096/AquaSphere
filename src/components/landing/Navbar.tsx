"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageContext";
import { cn } from "@/lib/utils";

interface NavbarProps {
  ctaLabel?: string;
  ctaHref?: string;
  alwaysSolid?: boolean;
}

const SECTION_IDS = ["home", "features", "how-it-works", "marketplace", "about"] as const;

export function Navbar({
  ctaLabel,
  ctaHref = "/register",
  alwaysSolid = false,
}: NavbarProps) {
  const { copy, isTelugu } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 32);

      if (currentY <= 80) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 8 && currentY > 96) {
        setHidden(true);
        setMobileOpen(false);
      } else if (currentY < lastScrollY.current - 8) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    lastScrollY.current = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (alwaysSolid) return;
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [alwaysSolid]);

  const solid = alwaysSolid || scrolled;
  const actionLabel = ctaLabel ?? copy.nav.getStarted;

  const navItems = [
    { id: "home", href: "/#home", label: copy.nav.home },
    { id: "features", href: "/#features", label: copy.nav.features },
    { id: "how-it-works", href: "/#how-it-works", label: copy.nav.howItWorks },
    { id: "marketplace", href: "/#marketplace", label: copy.nav.marketplace },
    { id: "about", href: "/#about", label: copy.nav.aboutUs },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-4 z-50 px-3 transition-transform duration-300 ease-out sm:top-5 sm:px-6 lg:px-8",
        hidden ? "-translate-y-28 pointer-events-none" : "translate-y-0"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1280px] items-center justify-between rounded-full border px-4 py-3 transition-all duration-300 sm:px-7 sm:py-3.5",
          solid
            ? "border-slate-200/90 bg-white/95 text-[#0B2545] shadow-lg backdrop-blur-md"
            : "border-white/20 bg-[#0B2545]/45 text-white shadow-xl shadow-black/15 backdrop-blur-md"
        )}
      >
        {/* Brand inside clean circular badge */}
        <Link href="/#home" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-xs">
            <Image
              src="/logo.png"
              alt="AquaSphere logo"
              width={38}
              height={38}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span
            className={cn(
              "font-heading text-lg font-extrabold tracking-tight sm:text-xl",
              solid ? "text-[#0B2545]" : "text-white"
            )}
          >
            AquaSphere
          </span>
        </Link>

        {/* Desktop Links with Active Section Indicator */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = !alwaysSolid && activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-[15px] font-medium transition-colors",
                  solid
                    ? isActive
                      ? "font-semibold text-[#0891B2]"
                      : "text-[#0B2545]/80 hover:text-[#0891B2]"
                    : isActive
                      ? "font-semibold text-white"
                      : "text-white/85 hover:text-white",
                  "after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:transition-transform",
                  isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                  solid ? "after:bg-[#0891B2]" : "after:bg-white",
                  isTelugu && "font-telugu"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary Action */}
        <div className="hidden items-center lg:flex">
          <Link
            href={ctaHref}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[15px] font-semibold shadow-sm transition active:scale-[0.98]",
              solid
                ? "bg-[#0B2545] text-white hover:bg-[#0891B2]"
                : "bg-white text-[#0B2545] hover:bg-[#ECFEFF]",
              isTelugu && !ctaLabel && "font-telugu"
            )}
          >
            <span>{actionLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border cursor-pointer transition",
              solid
                ? "border-slate-200 bg-[#F8FAFC] text-[#0B2545]"
                : "border-white/25 bg-white/15 text-white"
            )}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1280px] rounded-3xl border border-slate-200/80 bg-white/95 p-4 text-[#0B2545] shadow-xl backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0B2545] hover:bg-[#F8FAFC]",
                  isTelugu && "font-telugu"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 border-t border-slate-100 pt-3">
            <Link
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0B2545] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
