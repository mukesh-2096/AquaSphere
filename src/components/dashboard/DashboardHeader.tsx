"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, MapPin, Sprout, User } from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

export function DashboardHeader({ user }: { user: SessionUser }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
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

  const dashboardHref =
    user.role === "buyer" ? "/buyer/dashboard" : "/farmer/dashboard";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href={dashboardHref} className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white p-1">
              <Image
                src="/logo.png"
                alt="AquaSphere logo"
                width={34}
                height={34}
                className="h-full w-full object-contain"
                priority
              />
            </span>
            <span className="font-heading text-lg font-extrabold tracking-tight text-[#0B2545]">
              AquaSphere
            </span>
          </Link>

          <span className="hidden rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-bold text-[#0891B2] sm:inline-flex">
            {user.role === "farmer" ? "Farmer Dashboard" : "Buyer Dashboard"}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-bold text-[#0B2545]">{user.fullName}</p>
            <p className="flex items-center justify-end gap-1 text-xs text-slate-500">
              <MapPin className="h-3 w-3 text-[#0891B2]" />
              <span>
                {user.orgName} • {user.district}
              </span>
            </p>
          </div>

          {/* Profile Icon Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Open profile menu"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border p-1 pr-2.5 transition cursor-pointer",
                menuOpen
                  ? "border-[#0891B2] bg-[#ECFEFF] ring-3 ring-[#0891B2]/15"
                  : "border-slate-200 bg-[#F8FAFC] hover:border-[#0891B2]/50 hover:bg-white"
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B2545] text-white">
                <User className="h-4 w-4" />
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-slate-500 transition-transform duration-200",
                  menuOpen && "rotate-180 text-[#0891B2]"
                )}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200/90 bg-white py-1.5 shadow-xl"
              >
                <div className="border-b border-slate-100 px-4 py-2.5">
                  <p className="truncate text-sm font-bold text-[#0B2545]">{user.fullName}</p>
                  <p className="truncate text-xs text-slate-500">
                    {user.role === "farmer" ? "Shrimp Farmer" : "Harvest Buyer"}
                  </p>
                </div>

                <div className="py-1">
                  <Link
                    href="/dashboard/profile"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-[#0B2545] transition hover:bg-[#ECFEFF]/70 hover:text-[#0891B2]"
                  >
                    <User className="h-4 w-4 text-[#0891B2]" />
                    <span>My Profile</span>
                  </Link>

                  {user.role === "farmer" && (
                    <Link
                      href="/farmer/farm-details"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-[#0B2545] transition hover:bg-[#ECFEFF]/70 hover:text-[#0891B2]"
                    >
                      <Sprout className="h-4 w-4 text-[#0F766E]" />
                      <span>Farm Details</span>
                    </Link>
                  )}

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-60 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>{loggingOut ? "Logging out..." : "Logout"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
