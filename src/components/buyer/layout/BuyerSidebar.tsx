"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  Bookmark,
  Building2,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CreditCard,
  FileText,
  Globe,
  Handshake,
  LayoutDashboard,
  MessageSquare,
  PackageCheck,
  Plus,
  Scale,
  Search,
  Settings,
  ShoppingBag,
  Store,
  Truck,
  User,
} from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  teLabel: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeCount?: number;
}

interface NavGroup {
  id: string;
  title: string;
  teTitle: string;
  items: NavItem[];
}

export function BuyerSidebar() {
  const pathname = usePathname();
  const {
    user,
    isTelugu,
    toggleLang,
    sidebarCollapsed,
    setSidebarCollapsed,
    workspace,
  } = useBuyerPortal();

  const activeOffersCount = workspace.offers.filter(
    (o) => o.status === "Pending" || o.status === "Countered"
  ).length;

  const navGroups: NavGroup[] = [
    {
      id: "workspace",
      title: "WORKSPACE",
      teTitle: "వర్క్‌స్పేస్",
      items: [
        {
          label: "Overview",
          teLabel: "అవలోకనం",
          href: "/buyer/dashboard",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      id: "discover",
      title: "DISCOVER & SOURCE",
      teTitle: "హార్వెస్ట్ అన్వేషణ",
      items: [
        {
          label: "Marketplace",
          teLabel: "మార్కెట్‌ప్లేస్",
          href: "/buyer/marketplace",
          icon: Store,
        },
        {
          label: "Upcoming Harvests",
          teLabel: "రాబోయే హార్వెస్టులు",
          href: "/buyer/harvests",
          icon: Calendar,
        },
        {
          label: "Saved Harvests",
          teLabel: "సేవ్ చేసినవి",
          href: "/buyer/saved",
          icon: Bookmark,
        },
        {
          label: "Compare Harvests",
          teLabel: "సరిపోల్చండి",
          href: "/buyer/compare",
          icon: Scale,
        },
        {
          label: "My Requirements",
          teLabel: "నా అవసరాలు",
          href: "/buyer/requirements",
          icon: ClipboardList,
        },
      ],
    },
    {
      id: "procurement",
      title: "PROCUREMENT",
      teTitle: "కొనుగోలు నిర్వహణ",
      items: [
        {
          label: "My Offers",
          teLabel: "నా ఆఫర్లు",
          href: "/buyer/offers",
          icon: Handshake,
          badgeCount: activeOffersCount,
        },
        {
          label: "Negotiations",
          teLabel: "చర్చలు",
          href: "/buyer/negotiations",
          icon: MessageSquare,
        },
        {
          label: "Purchase Orders",
          teLabel: "కొనుగోలు ఆర్డర్లు",
          href: "/buyer/orders",
          icon: PackageCheck,
        },
        {
          label: "Delivery Tracking",
          teLabel: "డెలివరీ ట్రాకింగ్",
          href: "/buyer/deliveries",
          icon: Truck,
        },
      ],
    },
    {
      id: "finance",
      title: "FINANCE & INSIGHTS",
      teTitle: "చెల్లింపులు & విశ్లేషణ",
      items: [
        {
          label: "Payments",
          teLabel: "చెల్లింపులు",
          href: "/buyer/payments",
          icon: CreditCard,
        },
        {
          label: "Analytics",
          teLabel: "అనలిటిక్స్",
          href: "/buyer/analytics",
          icon: BarChart3,
        },
        {
          label: "Reports",
          teLabel: "నివేదికలు",
          href: "/buyer/reports",
          icon: FileText,
        },
      ],
    },
    {
      id: "preferences",
      title: "PREFERENCES",
      teTitle: "ప్రాధాన్యతలు",
      items: [
        {
          label: "Notifications",
          teLabel: "నోటిఫికేషన్లు",
          href: "/buyer/notifications",
          icon: Bell,
        },
        {
          label: "Business Profile",
          teLabel: "వ్యాపార ప్రొఫైల్",
          href: "/buyer/profile",
          icon: Building2,
        },
        {
          label: "Settings",
          teLabel: "సెట్టింగ్స్",
          href: "/buyer/settings",
          icon: Settings,
        },
      ],
    },
  ];

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    workspace: true,
    discover: true,
    procurement: true,
    finance: true,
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
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* Top Brand */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <Link href="/buyer/dashboard" className="flex items-center gap-2.5 overflow-hidden">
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
                  Shrimp Trade Network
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

        {/* Scrollable Navigation */}
        <nav
          aria-label="Buyer portal navigation"
          className="sidebar-scrollbar flex-1 space-y-4 overflow-y-auto px-3 py-4"
        >
          {navGroups.map((group) => {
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
                      const active =
                        pathname === item.href ||
                        (item.href !== "/buyer/dashboard" &&
                          pathname.startsWith(`${item.href}/`));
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

                            {!sidebarCollapsed &&
                              typeof item.badgeCount === "number" &&
                              item.badgeCount > 0 && (
                                <span className="rounded-full bg-[#06B6D4] px-2 py-0.5 text-[10px] font-extrabold text-[#0B2545]">
                                  {item.badgeCount}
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

          {/* Sidebar Quick Actions Card (matching reference UI) */}
          {!sidebarCollapsed && (
            <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
              <p className="px-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Quick Actions
              </p>
              <Link
                href="/buyer/marketplace"
                className="flex items-center gap-2 rounded-xl bg-[#0891B2] px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#0E7490]"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Browse Listings</span>
              </Link>
              <Link
                href="/buyer/requirements/new"
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <Plus className="h-3.5 w-3.5 text-[#67E8F9]" />
                <span>Create Purchase Request</span>
              </Link>
              <Link
                href="/buyer/saved"
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <Bookmark className="h-3.5 w-3.5 text-[#67E8F9]" />
                <span>Saved Harvests ({workspace.savedListingIds.length})</span>
              </Link>
            </div>
          )}
        </nav>
      </div>

      {/* Bottom Language Toggle & Visual Accent */}
      <div className="border-t border-white/10 p-3 space-y-2.5">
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
              <span className={!isTelugu ? "text-[#67E8F9]" : "text-white/70"}>
                English
              </span>
              {" / "}
              <span
                className={cn(
                  "font-telugu",
                  isTelugu ? "text-[#67E8F9]" : "text-white/70"
                )}
              >
                తెలుగు
              </span>
            </span>
          )}
        </button>

        {!sidebarCollapsed ? (
          <Link
            href="/buyer/profile"
            className="group relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 transition hover:bg-white/10"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0891B2] text-white">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">{user.fullName}</p>
              <p className="truncate text-[10px] text-[#67E8F9]">
                {workspace.profile.buyerType}
              </p>
            </div>
          </Link>
        ) : (
          <Link
            href="/buyer/profile"
            title="Business profile"
            className="flex items-center justify-center rounded-xl bg-white/5 p-2 text-white hover:bg-white/10"
          >
            <User className="h-4 w-4 text-[#67E8F9]" />
          </Link>
        )}
      </div>
    </aside>
  );
}
