import React from "react";
import { Users, Calendar, BarChart2, MoreVertical, Target } from "lucide-react";

interface AudienceCardProps {
  name: string;
  campaigns: number;
  date: string;
}

export default function AudienceCard({ name, campaigns, date }: AudienceCardProps) {
  return (
    <div className="group p-6 bg-muted/20 border border-border rounded-3xl hover:border-accent/40 transition-all hover:bg-muted/30">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-accent/20 rounded-2xl group-hover:bg-accent/30 transition-colors">
            <Users className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h4 className="text-lg font-bold font-headings text-foreground uppercase tracking-tight line-clamp-1">{name}</h4>
            <div className="flex items-center gap-3 mt-1">
              <span className="flex items-center gap-1 text-[10px] font-bold text-foreground/40 uppercase tracking-widest"><Calendar className="w-3 h-3" /> {date}</span>
            </div>
          </div>
        </div>
        <button className="p-2 text-foreground/20 hover:text-foreground transition-all">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Zone Preview Placeholder */}
      <div className="relative w-full h-[180px] bg-muted/40 border border-border rounded-2xl overflow-hidden mb-6 flex items-center justify-center p-8 group-hover:border-accent/20 transition-all">
        <div className="absolute inset-0 opacity-10 blur-[1px]">
           {/* Simple Grid/Map Pattern */}
           <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(#1e293b 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        </div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative p-6 bg-accent/10 rounded-full border border-accent/20">
             <Target className="w-10 h-10 text-accent/40 animate-pulse-slow" />
             <div className="absolute -inset-4 bg-accent/5 blur-[20px] rounded-full" />
          </div>
          <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest mt-4">Geofence Capture Zone</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-6">
        <div className="flex flex-col gap-1">
          <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Usage</p>
          <div className="flex items-center gap-2">
            <div className="p-1 bg-accent/10 rounded-md">
                <BarChart2 className="w-3 h-3 text-accent" />
            </div>
            <p className="text-sm font-bold text-foreground">{campaigns} Campaigns</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-muted/40 border border-border rounded-xl text-[10px] font-bold text-foreground/60 uppercase tracking-widest hover:text-accent hover:border-accent hover:bg-accent/5 transition-all">
          View Detail
        </button>
      </div>
    </div>
  );
}
