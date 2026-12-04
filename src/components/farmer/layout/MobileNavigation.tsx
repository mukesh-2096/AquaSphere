"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Plus, Sprout, Store, User } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const pathname = usePathname();
  const { openQuickAction } = useFarmerPortal();

  const items = [
    { label: "Home", href: "/farmer/dashboard", icon: Home },
    { label: "Farms", href: "/farmer/farms", icon: Sprout },
  ];

  const rightItems = [
    { label: "Market", href: "/farmer/marketplace", icon: Store },
    { label: "Profile", href: "/dashboard/profile", icon: User },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2 pt-1.5 pb-2 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-center">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold",
                active ? "text-[#0891B2]" : "text-slate-500"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        {/* Center Quick Add Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => openQuickAction("water")}
            className="-mt-5 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#0891B2] text-white shadow-lg transition active:scale-95 cursor-pointer"
            aria-label="Quick add farm record"
          >
            <Plus className="h-6 w-6" />
          </button>
        </div>

        {rightItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold",
                active ? "text-[#0891B2]" : "text-slate-500"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
