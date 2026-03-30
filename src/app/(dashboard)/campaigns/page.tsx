"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Plus, 
  Search, 
  Calendar, 
  ChevronDown, 
  Filter, 
  Target, 
  BarChart2, 
  Activity, 
  PlusCircle,
  MoveRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const statuses = [
  { name: "All", count: 0 },
  { name: "Live", count: 0 },
  { name: "Review", count: 0 },
  { name: "Paused", count: 0 },
  { name: "Draft", count: 0 },
  { name: "Ended", count: 0 },
  { name: "Removed", count: 0 },
];

const stats = [
  { label: "Active Campaigns", value: "0", icon: BarChart2 },
  { label: "Live Impressions", value: "0", icon: Activity },
];

export default function CampaignsPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [campaigns] = useState([]); // Empty state as requested

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold font-headings text-foreground mb-1 tracking-tight uppercase">Campaigns</h2>
          <p className="text-foreground/50">Manage and monitor your geofencing campaigns.</p>
        </div>
        <Link 
          href="/campaigns/create"
          className="flex items-center gap-2 px-6 py-3 bg-accent text-background font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          Create Campaign
        </Link>
      </div>

      {/* Stats Summary Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 bg-muted/20 border border-border rounded-2xl flex items-center gap-6 group hover:border-accent/40 transition-all">
            <div className="p-3 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
              <stat.icon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/50 uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground font-headings">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Actions Bar */}
      <div className="space-y-4">
        {/* Status Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {statuses.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={cn(
                "px-4 py-2 text-xs font-bold rounded-lg transition-all border whitespace-nowrap",
                activeTab === tab.name 
                  ? "bg-accent/10 text-accent border-accent/40" 
                  : "bg-muted/10 text-foreground/40 border-border hover:text-foreground hover:bg-muted/30"
              )}
            >
              {tab.name} {tab.count > 0 && <span className="ml-1 opacity-60">({tab.count})</span>}
            </button>
          ))}
        </div>

        {/* Search and Secondary Filters */}
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40 group-focus-within:text-accent transition-colors" />
            <input
              type="text"
              placeholder="Search campaigns..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-muted/20 border border-border rounded-xl outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-muted/20 border border-border rounded-xl text-sm font-semibold text-foreground/60 hover:text-foreground hover:bg-muted/40 transition-all">
            <Calendar className="w-4 h-4 text-accent" />
            Date range
            <ChevronDown className="w-4 h-4 opacity-40 ml-2" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-muted/20 border border-border rounded-xl text-sm font-semibold text-foreground/60 hover:text-foreground hover:bg-muted/40 transition-all">
            <Filter className="w-4 h-4 text-accent" />
            Advanced
          </button>
        </div>
      </div>

      {/* Campaigns Table Area */}
      {campaigns.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-muted/5 border border-dashed border-border rounded-[2.5rem] min-h-[400px] text-center">
          <div className="relative mb-8">
            <div className="absolute -inset-4 bg-accent/20 blur-[40px] rounded-full animate-pulse" />
            <div className="relative p-6 bg-accent/10 rounded-full border border-accent/20">
              <Target className="w-16 h-16 text-accent" />
            </div>
          </div>
          <h4 className="text-3xl font-bold font-headings text-foreground mb-4">No campaigns yet</h4>
          <p className="text-foreground/40 max-w-sm mb-10 leading-relaxed text-lg">
            Create your first campaign to start reaching your audience with hyper-precise geofencing.
          </p>
          <Link 
            href="/campaigns/create"
            className="flex items-center gap-3 px-8 py-4 bg-accent text-background font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group text-lg"
          >
            <PlusCircle className="w-6 h-6" />
            Create Campaign
            <MoveRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-muted/10 border border-border rounded-2xl overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-muted/30 border-b border-border text-left">
                <th className="p-4"><input type="checkbox" className="rounded bg-muted border-border text-accent focus:ring-accent" /></th>
                <th className="p-4 text-xs font-bold text-foreground/40 uppercase tracking-widest">Campaign</th>
                <th className="p-4 text-xs font-bold text-foreground/40 uppercase tracking-widest text-center">Impressions</th>
                <th className="p-4 text-xs font-bold text-foreground/40 uppercase tracking-widest text-center">Clicks</th>
                <th className="p-4 text-xs font-bold text-foreground/40 uppercase tracking-widest text-center">Conversions</th>
                <th className="p-4 text-xs font-bold text-foreground/40 uppercase tracking-widest text-right">Budget</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {/* Campaign rows would go here */}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
