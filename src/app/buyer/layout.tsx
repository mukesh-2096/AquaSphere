import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { loadBuyerWorkspace } from "@/lib/buyerStore";
import { BuyerShell } from "@/components/buyer/layout/BuyerShell";

async function BuyerLayoutGuard({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "buyer") {
    redirect("/farmer/dashboard");
  }

  const initialWorkspace = await loadBuyerWorkspace(user);

  return (
    <BuyerShell user={user} initialWorkspace={initialWorkspace}>
      {children}
    </BuyerShell>
  );
}

export default function BuyerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm font-medium text-slate-500">
          Loading AquaSphere Buyer Portal...
        </div>
      }
    >
      <BuyerLayoutGuard>{children}</BuyerLayoutGuard>
    </Suspense>
  );
}
