import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { loadFarmerFarmDetails } from "@/lib/farmDetails";
import { FarmDetailsClient } from "@/components/farmer/farm-details/FarmDetailsClient";

async function FarmDetailsLoader() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "farmer") {
    redirect("/dashboard/buyer");
  }

  const { summary } = await loadFarmerFarmDetails(user.userId, user.phone);

  return (
    <FarmDetailsClient
      initialSummary={summary}
      defaultDistrict={user.district}
    />
  );
}

export default function FarmerFarmDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1380px] space-y-6">
          <div className="h-16 w-72 animate-pulse rounded-2xl bg-slate-200/70" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-28 animate-pulse rounded-2xl bg-slate-200/70"
              />
            ))}
          </div>
          <div className="h-64 animate-pulse rounded-3xl bg-slate-200/70" />
        </div>
      }
    >
      <FarmDetailsLoader />
    </Suspense>
  );
}
