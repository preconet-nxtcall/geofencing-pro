"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BarChart3, 
  GanttChartSquare, 
  Users, 
  FileText, 
  CreditCard, 
  ChevronLeft, 
  ChevronRight,
  MapPin,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Campaigns", href: "/campaigns", icon: GanttChartSquare, badge: "NEW" },
  { name: "Audiences", href: "/audiences", icon: Users },
  { name: "Lead Forms", href: "/lead-forms", icon: FileText },
  { name: "Billing", href: "/billing", icon: CreditCard },
];

export default function Sidebar({ isMobileOpen, closeMobile }: { isMobileOpen?: boolean; closeMobile?: () => void }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden animate-in fade-in" 
          onClick={closeMobile} 
        />
      )}
      <div
        className={cn(
          "fixed md:relative flex flex-col h-screen bg-muted/30 border-r border-border transition-all duration-300 ease-in-out z-50 bg-background md:bg-transparent",
          isCollapsed ? "w-20" : "w-64",
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
      {/* Logo Section */}
      <div className="flex items-center h-16 px-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/20">
            <MapPin className="w-5 h-5 text-accent" />
          </div>
          {!isCollapsed && (
            <span className="text-xl font-bold tracking-tight text-foreground font-headings">
              Geofencing<span className="text-accent">.pro</span>
            </span>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => {
                if (window.innerWidth < 768 && closeMobile) {
                  closeMobile();
                }
              }}
              className={cn(
                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                isActive 
                  ? "bg-accent/10 text-accent border-l-2 border-accent" 
                  : "text-foreground/70 hover:bg-muted hover:text-foreground",
                isCollapsed && "justify-center px-0"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 shrink-0",
                isActive ? "text-accent" : "text-foreground/50",
                !isCollapsed && "mr-3"
              )} />
              
              {!isCollapsed && (
                <div className="flex items-center justify-between flex-1">
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-accent text-background rounded uppercase">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
              
              {isCollapsed && item.badge && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border border-background" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Desktop Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="hidden md:flex absolute top-20 -right-3 items-center justify-center w-6 h-6 bg-border border border-border rounded-full hover:bg-accent hover:border-accent transition-colors group"
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 text-foreground group-hover:text-background" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-foreground group-hover:text-background" />
        )}
      </button>

      {/* Mobile Close Button */}
      {isMobileOpen && (
        <button
          onClick={closeMobile}
          className="md:hidden absolute top-4 -right-12 p-2 bg-background border border-border rounded-xl text-foreground hover:text-accent transition-colors shadow-xl"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* User Profiles */}
      <div className="p-4 mt-auto border-t border-border">
        <div className={cn(
          "flex items-center gap-3",
          isCollapsed && "justify-center"
        )}>
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
            <span className="text-sm font-semibold text-accent">JD</span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">John Doe</p>
              <p className="text-xs text-foreground/50 truncate">john@geofencing.pro</p>
            </div>
          )}
        </div>
      </div>
      </div>
    </>
  );
}
