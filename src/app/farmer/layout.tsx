import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { FarmerShell } from "@/components/farmer/layout/FarmerShell";

async function FarmerLayoutGuard({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "farmer") {
    redirect("/dashboard/buyer");
  }

  return <FarmerShell user={user}>{children}</FarmerShell>;
}

export default function FarmerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm font-medium text-slate-500">
          Loading AquaSphere Farmer Portal...
        </div>
      }
    >
      <FarmerLayoutGuard>{children}</FarmerLayoutGuard>
    </Suspense>
  );
}
