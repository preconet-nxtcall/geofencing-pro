"use client";

import React, { useState } from "react";
import { 
  ArrowUpDown, 
  FileSpreadsheet, 
  FileText, 
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Report {
  id: string;
  campaign: string;
  impressions: number;
  clicks: number;
  ctr: string;
  dateRange: string;
  status?: string;
}

// Mock Data for the Reports Table
const initialReports: Report[] = [
  { id: "1", campaign: "NYC Food Festival Launch", status: "Live", impressions: 125400, clicks: 3240, ctr: "2.58%", dateRange: "Mar 1 - Mar 30, 2026" },
  { id: "2", campaign: "Downtown Retail Push", status: "Paused", impressions: 84200, clicks: 1850, ctr: "2.19%", dateRange: "Feb 15 - Mar 15, 2026" },
  { id: "3", campaign: "Airport Traveler Target", status: "Live", impressions: 245000, clicks: 8400, ctr: "3.42%", dateRange: "Jan 1 - Mar 30, 2026" },
  { id: "4", campaign: "Sports Arena Retargeting", status: "Ended", impressions: 15600, clicks: 420, ctr: "2.69%", dateRange: "Mar 20 - Mar 25, 2026" },
  { id: "5", campaign: "Local Coffee Promo", status: "Review", impressions: 4500, clicks: 185, ctr: "4.11%", dateRange: "Mar 25 - Mar 30, 2026" },
];

export default function ReportsTable({ reports = initialReports }: { reports?: Report[] }) {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const toggleSort = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const sortedData = [...reports].sort((a, b) => {
    return sortOrder === "asc" ? a.impressions - b.impressions : b.impressions - a.impressions;
  });

  const downloadCSV = (data: Report[], filename: string) => {
    const headers = ["ID", "Campaign", "Impressions", "Clicks", "CTR", "Date Range"];
    const csvContent = [
      headers.join(","), 
      ...data.map(r => `${r.id},"${r.campaign}",${r.impressions},${r.clicks},${r.ctr},"${r.dateRange}"`)
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleActionClick = (action: string, report: Report) => {
    if (action === "csv") {
      downloadCSV([report], `report-${report.campaign.replace(/\s+/g, '-').toLowerCase()}.csv`);
    } else {
      alert(`${action}: ${report.campaign}`);
    }
  };

  return (
    <div className="w-full bg-muted/10 border border-border rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-sm">
      <div className="p-8 border-b border-border bg-muted/20 flex items-center justify-between">
         <h4 className="text-xl font-bold font-headings text-foreground uppercase tracking-tight">Performance Ledger</h4>
         <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest leading-none">Last 30 Days</span>
            <div className="w-1.5 h-1.5 bg-accent/40 rounded-full" />
         </div>
      </div>
      
      <div className="overflow-x-auto overflow-y-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left bg-muted/10">
              <th className="p-6 text-xs font-bold text-foreground/40 uppercase tracking-widest border-b border-border">Campaign</th>
              <th className="p-6 text-xs font-bold text-foreground/40 uppercase tracking-widest border-b border-border cursor-pointer group" onClick={toggleSort}>
                <div className="flex items-center gap-2">
                  Impressions
                  <ArrowUpDown className={cn("w-3.5 h-3.5 transition-colors", sortOrder === "asc" ? "text-accent" : "text-foreground/20 group-hover:text-foreground")} />
                </div>
              </th>
              <th className="p-6 text-xs font-bold text-foreground/40 uppercase tracking-widest border-b border-border">Clicks</th>
              <th className="p-6 text-xs font-bold text-foreground/40 uppercase tracking-widest border-b border-border text-center">CTR</th>
              <th className="p-6 text-xs font-bold text-foreground/40 uppercase tracking-widest border-b border-border">Date Range</th>
              <th className="p-6 text-xs font-bold text-foreground/40 uppercase tracking-widest border-b border-border text-right leading-none">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {sortedData.map((report) => (
              <tr key={report.id} className="group hover:bg-accent/5 transition-all">
                <td className="p-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-foreground group-hover:text-accent transition-colors truncate max-w-[200px]">{report.campaign}</span>
                    <span className="text-[10px] font-bold text-foreground/20 uppercase tracking-widest">ID: CAMP-{report.id}</span>
                  </div>
                </td>
                <td className="p-6">
                  <span className="text-lg font-bold font-headings text-foreground leading-none">{report.impressions.toLocaleString()}</span>
                </td>
                <td className="p-6">
                  <span className="text-sm font-bold text-foreground/70 leading-none">{report.clicks.toLocaleString()}</span>
                </td>
                <td className="p-6 text-center">
                  <span className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-xs font-bold text-accent tracking-tighter">
                    {report.ctr}
                  </span>
                </td>
                <td className="p-6">
                  <span className="text-xs text-foreground/40 font-bold uppercase tracking-widest">{report.dateRange}</span>
                </td>
                <td className="p-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleActionClick("csv", report)} className="p-2 bg-muted/40 border border-border rounded-xl text-foreground/40 hover:text-accent hover:border-accent hover:bg-accent/10 transition-all active:scale-95 group/btn" title="Download CSV">
                      <FileSpreadsheet className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                    </button>
                    <button onClick={() => handleActionClick("Downloading PDF for", report)} className="p-2 bg-muted/40 border border-border rounded-xl text-foreground/40 hover:rose-500 hover:border-rose-500 hover:bg-rose-500/10 transition-all active:scale-95 group/btn" title="Download PDF">
                      <FileText className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                    </button>
                    <div className="w-[1px] h-6 bg-border mx-2" />
                    <button onClick={() => handleActionClick("Viewing details for", report)} className="p-2 bg-accent text-background rounded-xl hover:scale-110 active:scale-90 transition-all shadow-glow-accent">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-6 bg-muted/10 border-t border-border flex items-center justify-between">
         <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-[0.2em] ml-2">Showing {sortedData.length} Performance Segments</span>
         <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest hover:text-accent transition-all disabled:opacity-30 disabled:hover:text-foreground/40"
            >
              Previous
            </button>
            <div className="flex items-center gap-2">
               <div className="w-6 h-6 bg-accent rounded-lg flex items-center justify-center text-[10px] font-bold text-background leading-none">{currentPage}</div>
            </div>
            <button 
              onClick={() => setCurrentPage(p => p + 1)}
              className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest hover:text-accent transition-all"
            >
              Next
            </button>
         </div>
      </div>
    </div>
  );
}
