"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { useFarmerPortal } from "@/hooks/useFarmerPortal";
import { cn } from "@/lib/utils";

export function RecentActivities() {
  const { activities, toggleActivityDone, isTelugu } = useFarmerPortal();

  return (
    <section className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2
              className={cn(
                "font-heading text-lg font-extrabold text-[#0B2545]",
                isTelugu && "font-telugu"
              )}
            >
              {isTelugu ? "ఈరోజు ఫామ్ పనులు" : "Today's Farm Activities"}
            </h2>
            <p className="text-xs text-slate-500">Click an item to mark complete</p>
          </div>
          <Link
            href="/farmer/records"
            className="text-xs font-bold text-[#0891B2] hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {activities.slice(0, 6).map((item) => {
            const done = item.status === "Done";
            const badgeStyle =
              done
                ? "bg-emerald-50 text-[#16A34A]"
                : item.status === "Due today"
                  ? "bg-amber-50 text-amber-700"
                  : item.status === "Review offer"
                    ? "bg-[#ECFEFF] text-[#0891B2]"
                    : "bg-slate-100 text-slate-600";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleActivityDone(item.id)}
                className="flex w-full items-center justify-between gap-3 py-3 text-left transition hover:bg-[#F8FAFC]/80 cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  ) : item.status === "Due today" ? (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                  )}
                  <div>
                    <p
                      className={cn(
                        "text-sm font-semibold text-[#0B2545]",
                        done && "text-slate-400 line-through"
                      )}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500">{item.subtitle}</p>
                  </div>
                </div>

                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold",
                    badgeStyle
                  )}
                >
                  {item.status}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
