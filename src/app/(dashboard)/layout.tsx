"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { usePathname } from "next/navigation";

import { WalletProvider } from "@/context/WalletContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Logic to determine title based on pathname
  const getPageTitle = (path: string) => {
    if (path.includes("/reports")) return { title: "Reports", subtitle: "Analyze your campaign performance" };
    if (path.includes("/campaigns")) return { title: "Campaigns", subtitle: "Manage and launch your geofencing campaigns" };
    if (path.includes("/audiences")) return { title: "Audiences", subtitle: "Segment and target your ideal customers" };
    if (path.includes("/lead-forms")) return { title: "Lead Forms", subtitle: "Collect and manage customer inquiries" };
    if (path.includes("/billing")) return { title: "Billing", subtitle: "Manage your payments and wallet" };
    return { title: "Dashboard Overview", subtitle: "Welcome back, John!" };
  };

  const { title, subtitle } = getPageTitle(pathname);

  return (
    <WalletProvider>
      <div className="flex h-screen overflow-hidden bg-background font-body selection:bg-accent/30 selection:text-accent">
        <Sidebar isMobileOpen={isMobileMenuOpen} closeMobile={() => setIsMobileMenuOpen(false)} />
        
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden w-full relative">
          <Header title={title} subtitle={subtitle} onMenuToggle={() => setIsMobileMenuOpen(true)} />
          
          <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
              {children}
            </div>
          </div>
        </main>
      </div>
    </WalletProvider>
  );
}
