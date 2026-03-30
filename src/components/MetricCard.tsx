import React from "react";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  change: string;
  isPositive?: boolean;
  icon: LucideIcon;
}

export default function MetricCard({ 
  label, 
  value, 
  change, 
  isPositive = true, 
  icon: Icon 
}: MetricCardProps) {
  return (
    <div className="p-6 bg-muted/20 border border-border rounded-2xl hover:border-accent/40 transition-all group">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
          <Icon className="w-5 h-5 text-accent" />
        </div>
        <div className={cn(
          "flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold",
          isPositive ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
        )}>
          {isPositive ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{change}</span>
        </div>
      </div>
      <h3 className="text-sm font-medium text-foreground/50 mb-1">{label}</h3>
      <p className="text-2xl font-bold text-foreground font-headings">{value}</p>
    </div>
  );
}
