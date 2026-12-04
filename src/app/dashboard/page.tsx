import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";

async function DashboardRedirector(): Promise<React.ReactNode> {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role === "buyer") {
    redirect("/buyer/dashboard");
  }
  redirect("/farmer/dashboard");
  return null;
}

export default function DashboardIndexPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm text-slate-500">
          Loading your AquaSphere dashboard...
        </div>
      }
    >
      <DashboardRedirector />
    </Suspense>
  );
}
