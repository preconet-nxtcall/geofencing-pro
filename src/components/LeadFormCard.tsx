import React from "react";
import { ClipboardList, Calendar, LayoutList, ShieldCheck, MoreVertical } from "lucide-react";

interface LeadFormCardProps {
  name: string;
  updatedAt: string;
  fieldCount: number;
  requiredCount: number;
  fieldTypes: string[];
}

export default function LeadFormCard({ 
  name, 
  updatedAt, 
  fieldCount, 
  requiredCount, 
  fieldTypes 
}: LeadFormCardProps) {
  return (
    <div className="group p-6 bg-muted/20 border border-border rounded-3xl hover:border-accent/40 transition-all hover:bg-muted/30">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4 text-left">
          <div className="p-3 bg-accent/20 rounded-2xl group-hover:bg-accent/30 transition-colors">
            <ClipboardList className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h4 className="text-lg font-bold font-headings text-foreground uppercase tracking-tight line-clamp-1">{name}</h4>
            <div className="flex items-center gap-3 mt-1">
              <span className="flex items-center gap-1 text-[10px] font-bold text-foreground/40 uppercase tracking-widest leading-none">
                <Calendar className="w-3 h-3" /> Updated {updatedAt}
              </span>
            </div>
          </div>
        </div>
        <button className="p-2 text-foreground/20 hover:text-foreground transition-all">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex flex-col gap-1 p-3 bg-muted/20 rounded-xl border border-border/50">
          <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Total Fields</span>
          <div className="flex items-center gap-2">
            <LayoutList className="w-3 h-3 text-accent" />
            <span className="text-lg font-bold text-foreground font-headings">{fieldCount}</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 p-3 bg-muted/20 rounded-xl border border-border/50">
          <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Required</span>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            <span className="text-lg font-bold text-foreground font-headings">{requiredCount}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {fieldTypes.map((type, i) => (
            <span 
              key={i} 
              className="px-2 py-1 bg-accent/10 border border-accent/20 rounded-md text-[9px] font-bold text-accent uppercase tracking-wider"
            >
              {type}
            </span>
          ))}
        </div>
        
        <div className="flex flex-col gap-2 border-t border-border pt-4">
           <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Field Preview</span>
           <div className="flex flex-col gap-1">
              {fieldTypes.slice(0, 3).map((type, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] text-foreground/60">
                   <div className="w-1.5 h-1.5 bg-accent/40 rounded-full" />
                   <span className="capitalize">{type} Field</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
