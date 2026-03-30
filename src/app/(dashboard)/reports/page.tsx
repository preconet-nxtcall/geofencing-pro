"use client";

import React, { useState } from "react";
import { 
  Search, 
  TrendingUp, 
  MousePointer2, 
  Users, 
  Activity, 
  FileText, 
  ChevronDown,
  Filter,
  FileDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import WalletBanner from "@/components/WalletBanner";
import ReportsTable from "@/components/ReportsTable";

const summaryStats = [
  { label: "Total Impressions", value: "0", icon: TrendingUp },
  { label: "Total Clicks", value: "0", icon: MousePointer2 },
  { label: "Total Conversions", value: "0", icon: Users },
  { label: "Active Campaigns", value: "0", icon: Activity },
];

const filterTabs = [
  { name: "All", count: 0 },
  { name: "Live", count: 0 },
  { name: "Paused", count: 0 },
  { name: "Review", count: 0 },
  { name: "Draft", count: 0 },
  { name: "Ended", count: 0 },
  { name: "Removed", count: 0 },
];

const initialReports = [
  { id: "1", campaign: "NYC Food Festival Launch", status: "Live", impressions: 125400, clicks: 3240, ctr: "2.58%", dateRange: "Mar 1 - Mar 30, 2026" },
  { id: "2", campaign: "Downtown Retail Push", status: "Paused", impressions: 84200, clicks: 1850, ctr: "2.19%", dateRange: "Feb 15 - Mar 15, 2026" },
  { id: "3", campaign: "Airport Traveler Target", status: "Live", impressions: 245000, clicks: 8400, ctr: "3.42%", dateRange: "Jan 1 - Mar 30, 2026" },
  { id: "4", campaign: "Sports Arena Retargeting", status: "Ended", impressions: 15600, clicks: 420, ctr: "2.69%", dateRange: "Mar 20 - Mar 25, 2026" },
  { id: "5", campaign: "Local Coffee Promo", status: "Review", impressions: 4500, clicks: 185, ctr: "4.11%", dateRange: "Mar 25 - Mar 30, 2026" },
];

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [reports] = useState(initialReports);
  const [isExporting, setIsExporting] = useState(false);

  const downloadCSV = (data: typeof initialReports, filename: string) => {
    const headers = ["ID", "Campaign", "Status", "Impressions", "Clicks", "CTR", "Date Range"];
    const csvContent = [
      headers.join(","), 
      ...data.map(r => `${r.id},"${r.campaign}",${r.status},${r.impressions},${r.clicks},${r.ctr},"${r.dateRange}"`)
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.body.appendChild(document.createElement("a"));
    link.href = url;
    link.download = filename;
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportAll = () => {
    setIsExporting(true);
    setTimeout(() => {
      downloadCSV(filteredReports, `all-reports-${new Date().toISOString().split('T')[0]}.csv`);
      setIsExporting(false);
    }, 1000);
  };

  const filteredReports = reports.filter(r => {
    const matchesSearch = r.campaign.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "All" || r.status === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold font-headings text-foreground mb-1 tracking-tight uppercase">Reports</h2>
          <p className="text-foreground/50">Download campaign performance reports.</p>
        </div>
        <button 
          onClick={handleExportAll}
          disabled={isExporting || filteredReports.length === 0}
          className="flex items-center gap-2 px-6 py-3 bg-accent text-background font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none"
        >
          <FileDown className={cn("w-5 h-5 transition-transform duration-300", isExporting ? "animate-bounce" : "group-hover:rotate-12")} />
          {isExporting ? "Exporting..." : "Export All"}
        </button>
      </div>

      {/* Wallet Warning Banner (Persistent when empty) */}
      <WalletBanner />

      {/* Summary Statistics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryStats.map((stat) => (
          <div key={stat.label} className="p-6 bg-muted/20 border border-border rounded-2xl flex items-center gap-6 group hover:border-accent/40 transition-all">
            <div className="p-3 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
              <stat.icon className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground font-headings leading-none">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search Bar */}
      <div className="space-y-4">
        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filterTabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={cn(
                "px-4 py-2 text-xs font-bold rounded-lg transition-all border whitespace-nowrap",
                activeTab === tab.name 
                  ? "bg-accent/20 text-accent border-accent/40 ring-1 ring-accent/30 shadow-glow-accent" 
                  : "bg-muted/10 text-foreground/40 border-border hover:border-accent/20 hover:text-foreground"
              )}
            >
              {tab.name} {tab.count > 0 && <span className="ml-1 opacity-60">({tab.count})</span>}
            </button>
          ))}
        </div>

        {/* Search Bar and CSV Download */}
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40 group-focus-within:text-accent transition-colors" />
            <input
              type="text"
              placeholder="Search reports..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-muted/20 border border-border rounded-xl outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-muted/20 border border-border rounded-xl text-sm font-semibold text-foreground/60 hover:text-foreground hover:bg-muted/40 transition-all">
            <Filter className="w-4 h-4 text-accent" />
            Filter Table
            <ChevronDown className="w-4 h-4 opacity-40 ml-2" />
          </button>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-muted/5 border border-dashed border-border rounded-[2.5rem] min-h-[400px] text-center">
          <div className="relative mb-8">
            <div className="absolute -inset-4 bg-accent/20 blur-[40px] rounded-full animate-pulse" />
            <div className="relative p-6 bg-accent/10 rounded-full border border-accent/20">
              <FileText className="w-16 h-16 text-accent" />
            </div>
          </div>
          <h4 className="text-3xl font-bold font-headings text-foreground mb-4 uppercase">No reports available</h4>
          <p className="text-foreground/40 max-w-sm mb-10 leading-relaxed text-lg">
             Your campaign performance reports will appear here once your first campaign goes live.
          </p>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-muted/5 border border-dashed border-border rounded-[2.5rem] min-h-[400px] text-center">
          <h4 className="text-2xl font-bold font-headings text-foreground mb-2 uppercase">No Results Found</h4>
          <p className="text-foreground/40 max-w-sm leading-relaxed text-sm">
             No reports match your current search and filter criteria. Adjust your filters to see more results.
          </p>
        </div>
      ) : (
        <ReportsTable reports={filteredReports} />
      )}
    </div>
  );
}
