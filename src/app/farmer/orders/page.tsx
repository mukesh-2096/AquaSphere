"use client";

import React from "react";
import Link from "next/link";
import { PackageCheck } from "lucide-react";

export default function FarmerOrdersPage() {
  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#0B2545]">Orders</h1>
        <p className="text-sm text-slate-600">
          Accepted buyer offers, harvest weighment schedules, and payment settlement status.
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <PackageCheck className="mx-auto h-10 w-10 text-[#0891B2]" />
        <h2 className="mt-3 font-heading text-lg font-bold text-[#0B2545]">
          No confirmed harvest orders yet
        </h2>
        <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500">
          Review competing buyer offers first to choose the deal with the highest net
          realization before creating a harvest order.
        </p>
        <Link
          href="/farmer/offers"
          className="mt-5 inline-block rounded-full bg-[#0B2545] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0891B2]"
        >
          Review Buyer Offers
        </Link>
      </div>
    </div>
  );
}
