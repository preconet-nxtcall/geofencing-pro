"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  FilePlus, 
  Search, 
  LayoutList, 
  ShieldCheck, 
  MoveRight,
  ClipboardList
} from "lucide-react";
import LeadFormCard from "@/components/LeadFormCard";

const stats = [
  { label: "Total Forms", value: "0", icon: ClipboardList },
  { label: "Total Fields", value: "0", icon: LayoutList },
  { label: "Required Fields", value: "0", icon: ShieldCheck },
];

interface LeadForm {
  id: string;
  name: string;
  updatedAt: string;
  fieldCount: number;
  requiredCount: number;
  fieldTypes: string[];
}

export default function LeadFormsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [forms] = useState<LeadForm[]>([]); // Empty state as requested

  const filteredForms = forms.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold font-headings text-foreground mb-1 tracking-tight uppercase">Lead Forms</h2>
          <p className="text-foreground/50">Capture and manage leads from your campaigns.</p>
        </div>
        <Link 
          href="/lead-forms/create"
          className="flex items-center gap-2 px-6 py-3 bg-accent text-background font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group"
        >
          <FilePlus className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          New Lead Form
        </Link>
      </div>

      {/* Stats Row Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 bg-muted/20 border border-border rounded-2xl flex items-center gap-6 group hover:border-accent/40 transition-all">
            <div className="p-3 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
              <stat.icon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/50 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground font-headings leading-none">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Actions Bar */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40 group-focus-within:text-accent transition-colors" />
          <input
            type="text"
            placeholder="Search lead forms..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-muted/20 border border-border rounded-xl outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Grid Area */}
      {forms.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-muted/5 border border-dashed border-border rounded-[2.5rem] min-h-[400px] text-center">
          <div className="relative mb-8">
            <div className="absolute -inset-4 bg-accent/20 blur-[40px] rounded-full animate-pulse" />
            <div className="relative p-6 bg-accent/10 rounded-full border border-accent/20">
              <ClipboardList className="w-16 h-16 text-accent" />
            </div>
          </div>
          <h4 className="text-3xl font-bold font-headings text-foreground mb-4 uppercase">No lead forms yet</h4>
          <p className="text-foreground/40 max-w-sm mb-10 leading-relaxed text-lg">
            Build your first capture form and start converting your audience into leads.
          </p>
          <Link 
            href="/lead-forms/create"
            className="flex items-center gap-3 px-8 py-4 bg-accent text-background font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group text-lg"
          >
            <FilePlus className="w-6 h-6" />
            Create Lead Form
            <MoveRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      ) : filteredForms.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-muted/5 border border-dashed border-border rounded-[2.5rem] min-h-[400px] text-center">
          <h4 className="text-2xl font-bold font-headings text-foreground mb-2 uppercase">No Results Found</h4>
          <p className="text-foreground/40 max-w-sm leading-relaxed text-sm">
             No lead forms match your current search criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredForms.map((form) => (
              <LeadFormCard key={form.id} {...form} />
            ))}
        </div>
      )}
    </div>
  );
}
