"use client";

import React, { useState } from "react";
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  PlusCircle, 
  MoveRight
} from "lucide-react";
import AudienceModal from "@/components/AudienceModal";
import AudienceCard from "@/components/AudienceCard";

interface Audience {
  id: number;
  name: string;
  campaigns: number;
  date: string;
  radius?: number;
  geofence?: unknown;
}

export default function AudiencesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [audiences, setAudiences] = useState<Audience[]>([]); // Empty by default for demo
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAudiences = audiences.filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleCreateAudience = (newAudience: { name: string, radius: number, geofence: unknown }) => {
    setAudiences([...audiences, { ...newAudience, id: Date.now(), campaigns: 0, date: new Date().toLocaleDateString() }]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold font-headings text-foreground mb-1 tracking-tight uppercase">Audiences</h2>
          <p className="text-foreground/50">Define and manage your target audiences.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-accent text-background font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          New Audience
        </button>
      </div>

      {/* Search and Secondary Filters */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40 group-focus-within:text-accent transition-colors" />
          <input
            type="text"
            placeholder="Search audiences..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-muted/20 border border-border rounded-xl outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-muted/20 border border-border rounded-xl text-sm font-semibold text-foreground/60 hover:text-foreground hover:bg-muted/40 transition-all">
          <Filter className="w-4 h-4 text-accent" />
          All Segments
        </button>
      </div>

      {/* Audience Grid Area */}
      {audiences.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-muted/5 border border-dashed border-border rounded-[2.5rem] min-h-[400px] text-center">
          <div className="relative mb-8">
            <div className="absolute -inset-4 bg-accent/20 blur-[40px] rounded-full animate-pulse" />
            <div className="relative p-6 bg-accent/10 rounded-full border border-accent/20">
              <Users className="w-16 h-16 text-accent" />
            </div>
          </div>
          <h4 className="text-3xl font-bold font-headings text-foreground mb-4 uppercase">No audiences yet</h4>
          <p className="text-foreground/40 max-w-sm mb-10 leading-relaxed text-lg">
            Create your first reusable audience to target the right people across all your campaigns.
          </p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-3 px-8 py-4 bg-accent text-background font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group text-lg"
          >
            <PlusCircle className="w-6 h-6" />
            Create Audience
            <MoveRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      ) : filteredAudiences.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-muted/5 border border-dashed border-border rounded-[2.5rem] min-h-[400px] text-center">
          <h4 className="text-2xl font-bold font-headings text-foreground mb-2 uppercase">No Results Found</h4>
          <p className="text-foreground/40 max-w-sm leading-relaxed text-sm">
             No audiences match your current search criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAudiences.map((audience) => (
              <AudienceCard 
                key={audience.id} 
                name={audience.name} 
                campaigns={audience.campaigns} 
                date={audience.date} 
              />
            ))}
        </div>
      )}

      {/* Creation Modal */}
      {isModalOpen && (
        <AudienceModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleCreateAudience} 
        />
      )}
    </div>
  );
}
