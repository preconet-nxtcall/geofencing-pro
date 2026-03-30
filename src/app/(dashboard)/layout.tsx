"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

import { WalletProvider } from "@/context/WalletContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Auth guard
  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) return null;
  
  // Logic to determine title based on pathname
  const getPageTitle = (path: string) => {
    if (path.includes("/reports")) return { title: "Reports", subtitle: "Analyze your campaign performance" };
    if (path.includes("/campaigns")) return { title: "Campaigns", subtitle: "Manage and launch your geofencing campaigns" };
    if (path.includes("/audiences")) return { title: "Audiences", subtitle: "Segment and target your ideal customers" };
    if (path.includes("/lead-forms")) return { title: "Lead Forms", subtitle: "Collect and manage customer inquiries" };
    if (path.includes("/billing")) return { title: "Billing", subtitle: "Manage your payments and wallet" };
    return { title: "Dashboard Overview", subtitle: "Welcome back, Mannan!" };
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
