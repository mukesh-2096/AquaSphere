"use client";

import React from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { useBuyerPortal } from "@/hooks/useBuyerPortal";
import { cn } from "@/lib/utils";

export default function BuyerNotificationsPage() {
  const { workspace, markNotificationsRead } = useBuyerPortal();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">
            Procurement Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Real-time updates for counter offers, harvest matches, purchase orders, and dispatches.
          </p>
        </div>

        <button
          type="button"
          onClick={() => markNotificationsRead()}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0891B2] hover:border-[#0891B2] cursor-pointer"
        >
          <CheckCheck className="h-4 w-4" />
          Mark All as Read
        </button>
      </div>

      <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
        {workspace.notifications.map((n) => (
          <Link
            key={n.id}
            href={n.href}
            className={cn(
              "flex items-start justify-between gap-4 p-4 transition hover:bg-[#F8FAFC]",
              !n.read && "bg-[#ECFEFF]/35"
            )}
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0891B2]">
                <Bell className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0B2545]">{n.title}</p>
                <p className="mt-0.5 text-xs text-slate-600">{n.subtitle}</p>
              </div>
            </div>
            <span className="shrink-0 text-[11px] font-semibold text-slate-400">
              {n.timeLabel}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
