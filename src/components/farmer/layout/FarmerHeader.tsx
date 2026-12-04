"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, ChevronDown, Globe, LogOut, Sprout, User } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn } from "@/lib/utils";

export function FarmerHeader() {
  const router = useRouter();
  const { user, isTelugu, toggleLang, activities } = useFarmerPortal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const pendingAlerts = activities.filter((a) => a.status !== "Done").slice(0, 4);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Mobile Brand + Desktop Title */}
        <div className="flex items-center gap-3">
          <Link href="/farmer/dashboard" className="flex items-center gap-2 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white p-1">
              <Image
                src="/logo.png"
                alt="AquaSphere"
                width={30}
                height={30}
                className="h-full w-full object-contain"
              />
            </span>
          </Link>
          <div>
            <h2
              className={cn(
                "font-heading text-base font-extrabold text-[#0B2545] sm:text-lg",
                isTelugu && "font-telugu"
              )}
            >
              {isTelugu ? "రైతు డాష్‌బోర్డ్" : "Farmer Dashboard"}
            </h2>
            <p className="hidden text-xs text-slate-500 sm:block">
              {user.orgName} • {user.district}
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Mobile Language Toggle */}
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#0B2545] lg:hidden cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#0891B2]" />
            <span>{isTelugu ? "EN" : "తెలుగు"}</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((o) => !o)}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F8FAFC] text-[#0B2545] transition hover:border-[#0891B2] cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              {pendingAlerts.length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
                  <span className="text-xs font-bold text-[#0B2545] uppercase">
                    Actionable Alerts
                  </span>
                  <span className="rounded-full bg-[#ECFEFF] px-2 py-0.5 text-[10px] font-bold text-[#0891B2]">
                    {pendingAlerts.length} open
                  </span>
                </div>
                <div className="divide-y divide-slate-100">
                  {pendingAlerts.map((item) => (
                    <Link
                      key={item.id}
                      href="/farmer/notifications"
                      onClick={() => setNotifOpen(false)}
                      className="block px-4 py-2.5 text-xs hover:bg-[#F8FAFC]"
                    >
                      <p className="font-semibold text-[#0B2545]">{item.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">{item.subtitle}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown (My Profile & Logout) */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Open profile menu"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border p-1 pr-2.5 transition cursor-pointer",
                menuOpen
                  ? "border-[#0891B2] bg-[#ECFEFF] ring-3 ring-[#0891B2]/15"
                  : "border-slate-200 bg-[#F8FAFC] hover:border-[#0891B2]/50 hover:bg-white"
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B2545] text-white">
                <User className="h-4 w-4" />
              </span>
              <span className="hidden text-left sm:block">
                <span className="block text-xs font-bold text-[#0B2545]">
                  {user.fullName}
                </span>
                <span className="block text-[10px] text-slate-500">Farmer</span>
              </span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-slate-500 transition-transform",
                  menuOpen && "rotate-180 text-[#0891B2]"
                )}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl"
              >
                <div className="border-b border-slate-100 px-4 py-2.5">
                  <p className="truncate text-sm font-bold text-[#0B2545]">{user.fullName}</p>
                  <p className="truncate text-xs text-slate-500">{user.orgName}</p>
                </div>

                <Link
                  href="/dashboard/profile"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-[#0B2545] hover:bg-[#ECFEFF]/70 hover:text-[#0891B2]"
                >
                  <User className="h-4 w-4 text-[#0891B2]" />
                  <span>My Profile</span>
                </Link>

                <Link
                  href="/farmer/farm-details"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-[#0B2545] hover:bg-[#ECFEFF]/70 hover:text-[#0891B2]"
                >
                  <Sprout className="h-4 w-4 text-[#0F766E]" />
                  <span>Farm Details</span>
                </Link>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{loggingOut ? "Logging out..." : "Logout"}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
