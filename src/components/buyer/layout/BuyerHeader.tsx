"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Building2,
  ChevronDown,
  Globe,
  LogOut,
  Search,
  User,
} from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { cn } from "@/lib/utils";

const ROUTE_TITLES: Record<string, string> = {
  "/buyer/dashboard": "Buyer Dashboard",
  "/buyer/marketplace": "Shrimp Marketplace",
  "/buyer/harvests": "Upcoming Harvests",
  "/buyer/saved": "Saved Harvests",
  "/buyer/compare": "Compare Harvests",
  "/buyer/requirements": "My Requirements",
  "/buyer/requirements/new": "New Procurement Requirement",
  "/buyer/offers": "My Offers",
  "/buyer/negotiations": "Negotiations",
  "/buyer/orders": "Purchase Orders",
  "/buyer/deliveries": "Delivery Tracking",
  "/buyer/payments": "Payments & Reconciliation",
  "/buyer/analytics": "Procurement Analytics",
  "/buyer/reports": "Procurement Reports",
  "/buyer/profile": "Business Profile",
  "/buyer/notifications": "Notifications",
  "/buyer/settings": "Portal Settings",
};

export function BuyerHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const {
    user,
    isTelugu,
    toggleLang,
    searchQuery,
    setSearchQuery,
    workspace,
    markNotificationsRead,
  } = useBuyerPortal();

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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pathname !== "/buyer/marketplace" && pathname !== "/buyer/dashboard") {
      router.push("/buyer/marketplace");
    }
  };

  const unreadAlerts = workspace.notifications.filter((n) => !n.read);
  const pageTitle =
    ROUTE_TITLES[pathname] ??
    (pathname.startsWith("/buyer/marketplace/")
      ? "Harvest Details"
      : pathname.startsWith("/buyer/offers/")
        ? "Offer Details"
        : pathname.startsWith("/buyer/orders/")
          ? "Order Details"
          : "Buyer Dashboard");

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Mobile Logo + Title */}
        <div className="flex items-center gap-3">
          <Link href="/buyer/dashboard" className="flex items-center gap-2 lg:hidden">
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
              {isTelugu ? "కొనుగోలుదారు డాష్‌బోర్డ్" : pageTitle}
            </h2>
            <p className="hidden text-xs text-slate-500 sm:block">
              {workspace.profile.businessName} • {workspace.profile.buyerType}
            </p>
          </div>
        </div>

        {/* Center Global Search Bar (matching reference UI) */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden max-w-md flex-1 md:block"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by location, size (count/kg), quantity..."
              className="w-full rounded-full border border-slate-200 bg-[#F8FAFC] py-2 pr-4 pl-10 text-xs font-medium text-[#0B2545] placeholder:text-slate-400 outline-none transition focus:border-[#0891B2] focus:bg-white focus:ring-3 focus:ring-[#0891B2]/15"
            />
          </div>
        </form>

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
              {unreadAlerts.length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
                  <span className="text-xs font-bold text-[#0B2545] uppercase">
                    Procurement Alerts
                  </span>
                  {unreadAlerts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => markNotificationsRead()}
                      className="text-[11px] font-bold text-[#0891B2] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="divide-y divide-slate-100">
                  {workspace.notifications.slice(0, 4).map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setNotifOpen(false)}
                      className={cn(
                        "block px-4 py-2.5 text-xs hover:bg-[#F8FAFC]",
                        !item.read && "bg-[#ECFEFF]/35"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-[#0B2545]">{item.title}</p>
                        <span className="text-[10px] text-slate-400">
                          {item.timeLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {item.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/buyer/notifications"
                  onClick={() => setNotifOpen(false)}
                  className="block border-t border-slate-100 bg-[#F8FAFC] px-4 py-2 text-center text-xs font-bold text-[#0891B2] hover:underline"
                >
                  View all notifications
                </Link>
              </div>
            )}
          </div>

          {/* Profile Icon Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Open buyer profile menu"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border p-1 pr-2.5 transition cursor-pointer",
                menuOpen
                  ? "border-[#0891B2] bg-[#ECFEFF] ring-3 ring-[#0891B2]/15"
                  : "border-slate-200 bg-[#F8FAFC] hover:border-[#0891B2]/50 hover:bg-white"
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0891B2] text-white">
                <User className="h-4 w-4" />
              </span>
              <span className="hidden text-left sm:block">
                <span className="block text-xs font-bold text-[#0B2545]">
                  {user.fullName}
                </span>
                <span className="block text-[10px] text-slate-500">Buyer</span>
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
                className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl"
              >
                <div className="border-b border-slate-100 px-4 py-2.5">
                  <p className="truncate text-sm font-bold text-[#0B2545]">
                    {user.fullName}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {workspace.profile.businessName}
                  </p>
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
                  href="/buyer/profile"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-[#0B2545] hover:bg-[#ECFEFF]/70 hover:text-[#0891B2]"
                >
                  <Building2 className="h-4 w-4 text-[#0F766E]" />
                  <span>Business Profile</span>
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
