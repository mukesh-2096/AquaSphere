"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Handshake,
  Home,
  PackageCheck,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function BuyerMobileNav() {
  const pathname = usePathname();

  const items = [
    { label: "Home", href: "/buyer/dashboard", icon: Home },
    { label: "Market", href: "/buyer/marketplace", icon: Store },
    { label: "Offers", href: "/buyer/offers", icon: Handshake },
    { label: "Orders", href: "/buyer/orders", icon: PackageCheck },
    { label: "Profile", href: "/buyer/profile", icon: Building2 },
  ];

  return (
    <nav
      aria-label="Buyer mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2 pt-1.5 pb-2 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-center">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href ||
            (item.href !== "/buyer/dashboard" &&
              pathname.startsWith(`${item.href}/`));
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
