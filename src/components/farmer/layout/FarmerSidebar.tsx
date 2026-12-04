"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Bell,
  Calculator,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Droplets,
  FileText,
  Globe,
  HelpCircle,
  LayoutDashboard,
  PackageCheck,
  Scale,
  Settings,
  ShoppingBag,
  Sprout,
  Store,
  Tag,
  TrendingUp,
  User,
  Wallet,
  Waves,
} from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  teLabel: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface NavGroup {
  id: string;
  title: string;
  teTitle: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "workspace",
    title: "WORKSPACE",
    teTitle: "వర్క్‌స్పేస్",
    items: [
      { label: "Overview", teLabel: "అవలోకనం", href: "/farmer/dashboard", icon: LayoutDashboard },
      { label: "My Farms", teLabel: "నా ఫామ్‌లు", href: "/farmer/farms", icon: Sprout },
      { label: "Ponds & Crops", teLabel: "చెరువులు & పంటలు", href: "/farmer/ponds", icon: Waves },
    ],
  },
  {
    id: "management",
    title: "FARM MANAGEMENT",
    teTitle: "ఫామ్ నిర్వహణ",
    items: [
      { label: "Daily Records", teLabel: "రోజువారీ నమోదు", href: "/farmer/records", icon: ClipboardList },
      { label: "Water Quality", teLabel: "నీటి నాణ్యత", href: "/farmer/water-quality", icon: Droplets },
      { label: "Feed Management", teLabel: "మేత నిర్వహణ", href: "/farmer/feed", icon: Activity },
      { label: "Growth Sampling", teLabel: "పెరుగుదల నమూనా", href: "/farmer/growth", icon: TrendingUp },
      { label: "Expenses", teLabel: "ఖర్చులు", href: "/farmer/expenses", icon: Wallet },
    ],
  },
  {
    id: "intelligence",
    title: "CROP INTELLIGENCE",
    teTitle: "పంట విశ్లేషణ",
    items: [
      { label: "Crop Analytics", teLabel: "పంట అనలిటిక్స్", href: "/farmer/analytics", icon: BarChart3 },
      { label: "Harvest Planning", teLabel: "హార్వెస్ట్ ప్లానింగ్", href: "/farmer/harvest", icon: Scale },
      { label: "Profit Simulator", teLabel: "లాభం సిమ్యులేటర్", href: "/farmer/simulator", icon: Calculator },
    ],
  },
  {
    id: "marketplace",
    title: "MARKETPLACE",
    teTitle: "మార్కెట్‌ప్లేస్",
    items: [
      { label: "Explore Marketplace", teLabel: "మార్కెట్ చూడండి", href: "/farmer/marketplace", icon: Store },
      { label: "My Listings", teLabel: "నా లిస్టింగ్‌లు", href: "/farmer/listings", icon: Tag },
      { label: "Buyer Offers", teLabel: "కొనుగోలుదారు ఆఫర్లు", href: "/farmer/offers", icon: ShoppingBag, badge: "2" },
      { label: "Orders", teLabel: "ఆర్డర్లు", href: "/farmer/orders", icon: PackageCheck },
    ],
  },
  {
    id: "preferences",
    title: "PREFERENCES",
    teTitle: "ప్రాధాన్యతలు",
    items: [
      { label: "Reports", teLabel: "నివేదికలు", href: "/farmer/reports", icon: FileText },
      { label: "Notifications", teLabel: "నోటిఫికేషన్లు", href: "/farmer/notifications", icon: Bell },
      { label: "Settings", teLabel: "సెట్టింగ్స్", href: "/farmer/settings", icon: Settings },
      { label: "Help & Support", teLabel: "సహాయం", href: "/farmer/settings#help", icon: HelpCircle },
    ],
  },
];

export function FarmerSidebar() {
  const pathname = usePathname();
  const {
    user,
    isTelugu,
    toggleLang,
    sidebarCollapsed,
    setSidebarCollapsed,
  } = useFarmerPortal();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    workspace: true,
    management: true,
    intelligence: true,
    marketplace: true,
    preferences: false,
  });

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col justify-between bg-[#0B2545] text-white transition-all duration-300 lg:flex",
        sidebarCollapsed ? "w-[82px]" : "w-[264px]"
      )}
    >
      {/* Top Brand + Collapse */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <Link href="/farmer/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1">
              <Image
                src="/logo.png"
                alt="AquaSphere"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </span>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <span className="block truncate font-heading text-lg font-extrabold tracking-tight text-white">
                  AquaSphere
                </span>
                <span className="block truncate text-[10px] font-medium text-[#67E8F9]">
                  From Pond to Profit
                </span>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white cursor-pointer"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Navigation Groups */}
        <nav
          aria-label="Farmer portal navigation"
          className="sidebar-scrollbar flex-1 space-y-4 overflow-y-auto px-3 py-4"
        >
          {NAV_GROUPS.map((group) => {
            const isExpanded = sidebarCollapsed ? true : openGroups[group.id];
            return (
              <div key={group.id}>
                {!sidebarCollapsed && (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className="mb-1.5 flex w-full items-center justify-between px-2.5 text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase hover:text-white cursor-pointer"
                  >
                    <span className={isTelugu ? "font-telugu tracking-normal" : ""}>
                      {isTelugu ? group.teTitle : group.title}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </button>
                )}

                {isExpanded && (
                  <ul className="space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const cleanHref = item.href.split("#")[0];
                      const active = pathname === cleanHref;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            title={sidebarCollapsed ? item.label : undefined}
                            className={cn(
                              "flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium transition",
                              active
                                ? "bg-[#0891B2] font-semibold text-white shadow-sm"
                                : "text-slate-300 hover:bg-white/10 hover:text-white",
                              sidebarCollapsed && "justify-center px-2"
                            )}
                          >
                            <span className="flex items-center gap-2.5 overflow-hidden">
                              <Icon className="h-4 w-4 shrink-0" />
                              {!sidebarCollapsed && (
                                <span
                                  className={cn(
                                    "truncate",
                                    isTelugu && "font-telugu"
                                  )}
                                >
                                  {isTelugu ? item.teLabel : item.label}
                                </span>
                              )}
                            </span>

                            {!sidebarCollapsed && item.badge && (
                              <span className="rounded-full bg-[#F59E0B] px-1.5 py-0.5 text-[10px] font-extrabold text-[#0B2545]">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Language Toggle & Profile Link */}
      <div className="space-y-2.5 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={toggleLang}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer",
            sidebarCollapsed && "px-2"
          )}
          title="Switch English / Telugu"
        >
          <Globe className="h-3.5 w-3.5 shrink-0 text-[#67E8F9]" />
          {!sidebarCollapsed && (
            <span>
              <span className={!isTelugu ? "text-[#67E8F9]" : "text-white/70"}>English</span>
              {" / "}
              <span className={cn("font-telugu", isTelugu ? "text-[#67E8F9]" : "text-white/70")}>
                తెలుగు
              </span>
            </span>
          )}
        </button>

        <Link
          href="/dashboard/profile"
          className={cn(
            "flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2.5 transition hover:bg-white/10",
            sidebarCollapsed && "justify-center px-2"
          )}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0891B2] text-white">
            <User className="h-4 w-4" />
          </span>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">{user.fullName}</p>
              <p className="truncate text-[11px] text-slate-300">My profile</p>
            </div>
          )}
        </Link>
      </div>
    </aside>
  );
}
