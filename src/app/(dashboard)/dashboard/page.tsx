"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Plus, 
  ChevronRight,
  TrendingUp as TrendingUpIcon,
  MousePointer2 as MousePointerIcon,
  Users as UsersIcon,
  Activity as ActivityIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import MetricCard from "@/components/MetricCard";
import PerformanceChart from "@/components/PerformanceChart";
import RecentCampaignsTable from "@/components/RecentCampaignsTable";
import WalletBanner from "@/components/WalletBanner";

const timeFilters = [
  "Today",
  "Last 7 days",
  "Last 30 days",
  "Last 6 months",
  "Last 1 year",
  "All time"
];

const analyticsData = [
  { label: "Total Impressions", value: "0", change: "+0%", isPositive: true, icon: TrendingUpIcon },
  { label: "Total Clicks", value: "0", change: "+0%", isPositive: true, icon: MousePointerIcon },
  { label: "Total Conversions", value: "0", change: "+0%", isPositive: true, icon: UsersIcon },
  { label: "Average CTR", value: "0.00%", change: "+0%", isPositive: true, icon: ActivityIcon },
];

const allTimeOverview = [
  { label: "All-time Impressions", value: "0" },
  { label: "All-time Clicks", value: "0" },
  { label: "All-time Conversions", value: "0" },
  { label: "Active Campaigns", value: "0" },
  { label: "Overall CTR", value: "0.00%" },
];

export default function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState("Last 30 days");

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold font-headings text-foreground mb-1 tracking-tight">Welcome back 👋</h2>
          <p className="text-foreground/50">Here&apos;s what&apos;s happening with your geofencing campaigns.</p>
        </div>
        <Link 
          href="/campaigns/create"
          className="flex items-center gap-2 px-6 py-3 bg-accent text-background font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          New Campaign
        </Link>
      </div>

      {/* Wallet Warning Banner */}
      <WalletBanner />

      {/* Time Filters & Analytics */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-muted/20 border border-border w-fit rounded-xl overflow-hidden">
          {timeFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-2 text-xs font-bold rounded-lg transition-all",
                activeFilter === filter 
                  ? "bg-accent text-background shadow-sm" 
                  : "text-foreground/40 hover:text-foreground hover:bg-muted/40"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {analyticsData.map((stat) => (
            <MetricCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>

      {/* Performance Chart & All-time Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        
        <div className="p-8 bg-muted/20 border border-border rounded-2xl flex flex-col group hover:border-accent/40 transition-all">
          <h4 className="text-lg font-bold font-headings text-foreground uppercase tracking-tight mb-8">All-time Overview</h4>
          <div className="space-y-8 flex-1">
            {allTimeOverview.map((item) => (
              <div key={item.label} className="flex flex-col gap-1 group/item">
                <span className="text-xs font-bold text-foreground/40 uppercase tracking-widest">{item.label}</span>
                <span className="text-2xl font-bold text-foreground group-hover/item:text-accent transition-colors font-headings">{item.value}</span>
              </div>
            ))}
          </div>
          <button className="mt-8 flex items-center justify-between p-4 bg-muted/40 border border-border rounded-xl text-sm font-semibold hover:bg-accent/10 hover:border-accent/40 group transition-all">
            <span className="text-foreground group-hover:text-accent">View Detailed Reports</span>
            <ChevronRight className="w-5 h-5 text-foreground/20 group-hover:text-accent" />
          </button>
        </div>
      </div>

      {/* Recent Campaigns Table Section */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold font-headings text-foreground uppercase tracking-tight">Recent Campaigns</h3>
        <RecentCampaignsTable />
      </div>
    </div>
  );
}
