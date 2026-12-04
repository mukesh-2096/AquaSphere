import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ProfileClient } from "@/components/dashboard/ProfileClient";

async function ProfileContent() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B2545]">
      <DashboardHeader user={user} />
      <ProfileClient user={user} />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm text-slate-500">
          Loading your AquaSphere profile...
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
