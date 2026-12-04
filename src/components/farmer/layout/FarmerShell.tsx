"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { FarmerPortalProvider, useFarmerPortal } from "@/hooks/useFarmerPortal";
import { FarmerSidebar } from "./FarmerSidebar";
import { FarmerHeader } from "./FarmerHeader";
import { MobileNavigation } from "./MobileNavigation";
import { QuickActionsModal } from "../dashboard/QuickActionsModal";

function ToastBanner() {
  const { toastMessage } = useFarmerPortal();
  if (!toastMessage) return null;

  return (
    <div className="fixed right-4 bottom-20 z-50 flex items-center gap-2 rounded-xl bg-[#0B2545] px-4 py-3 text-xs font-semibold text-white shadow-xl lg:bottom-6">
      <CheckCircle2 className="h-4 w-4 text-[#2DD4BF]" />
      <span>{toastMessage}</span>
    </div>
  );
}

export function FarmerShell({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  return (
    <FarmerPortalProvider user={user}>
      <div className="flex min-h-screen bg-[#F8FAFC] text-[#0B2545]">
        <FarmerSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <FarmerHeader />
          <main className="flex-1 px-4 pt-5 pb-24 sm:px-6 lg:px-8 lg:pb-12">
            {children}
          </main>
        </div>
        <MobileNavigation />
        <QuickActionsModal />
        <ToastBanner />
      </div>
    </FarmerPortalProvider>
  );
}
