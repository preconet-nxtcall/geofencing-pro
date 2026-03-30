"use client";

import React from "react";
import { MoveRight, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

interface Campaign {
  id: string;
  name: string;
  status: "Active" | "Paused" | "Completed" | "Draft";
  impressions: string;
  clicks: string;
  ctr: string;
}

const campaigns: Campaign[] = []; // Empty for demonstration as requested

export default function RecentCampaignsTable() {
  if (campaigns.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center p-12 bg-muted/10 border border-dashed border-border rounded-3xl min-h-[300px]">
        <div className="p-4 bg-muted/40 rounded-full mb-4">
          <LayoutGrid className="w-10 h-10 text-foreground/20" />
        </div>
        <h4 className="text-xl font-bold font-headings text-foreground/80 mb-2">No campaigns yet</h4>
        <p className="text-sm text-foreground/40 text-center mb-8 max-w-sm">
          Get started with your first hyper-precise geofencing campaign and drive measurable results.
        </p>
        <button className="flex items-center gap-2 px-6 py-2 bg-accent text-background font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group">
          Create your first one
          <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-6 bg-muted/20 border border-border rounded-2xl">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold font-headings text-foreground uppercase tracking-tight">Recent Campaigns</h3>
        <button className="text-sm font-semibold text-accent hover:underline flex items-center gap-1">
          View All <MoveRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="pb-4 text-xs font-bold text-foreground/40 uppercase tracking-widest px-4">Campaign Name</th>
              <th className="pb-4 text-xs font-bold text-foreground/40 uppercase tracking-widest px-4">Status</th>
              <th className="pb-4 text-xs font-bold text-foreground/40 uppercase tracking-widest px-4">Impressions</th>
              <th className="pb-4 text-xs font-bold text-foreground/40 uppercase tracking-widest px-4">Clicks</th>
              <th className="pb-4 text-xs font-bold text-foreground/40 uppercase tracking-widest px-4">CTR</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {campaigns.map((campaign) => (
              <tr key={campaign.id} className="group hover:bg-muted/30 transition-colors">
                <td className="py-4 px-4 font-medium text-foreground">{campaign.name}</td>
                <td className="py-4 px-4">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                    campaign.status === "Active" ? "bg-emerald-500/10 text-emerald-500" :
                    campaign.status === "Paused" ? "bg-amber-500/10 text-amber-500" :
                    "bg-muted text-foreground/50 text-[10px] "
                  )}>
                    {campaign.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-foreground/80">{campaign.impressions}</td>
                <td className="py-4 px-4 text-foreground/80">{campaign.clicks}</td>
                <td className="py-4 px-4 font-bold text-accent">{campaign.ctr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
