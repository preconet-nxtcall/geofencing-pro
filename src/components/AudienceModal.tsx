"use client";

import React, { useState } from "react";
import { 
  X, 
  MapPin, 
  Target, 
  CheckCircle2, 
  Users, 
  User, 
  UserPlus, 
  Sparkles, 
  Target as TargetIcon, 
  Laptop, 
  Smartphone, 
  Tablet, 
  Monitor,
  LayoutGrid,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";
import GeofenceMap from "./GeofenceMap";

interface AudienceModalProps {
  onClose: () => void;
  onSave: (audience: any) => void;
}

export default function AudienceModal({ onClose, onSave }: AudienceModalProps) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("all");
  const [ageRange, setAgeRange] = useState([18, 65]);
  const [deviceType, setDeviceType] = useState("all");
  const [operatingSystem, setOperatingSystem] = useState("all");
  const [showMap, setShowMap] = useState(false);
  const [geofence, setGeofence] = useState<any>(null);

  const handleSave = () => {
    if (!name) return;
    onSave({ 
      name, 
      gender, 
      ageRange, 
      deviceType, 
      operatingSystem,
      geofence 
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-3xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-background border border-border rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-8 border-b border-border bg-muted/10 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-6 bg-accent rounded-full" />
            <div>
              <h3 className="text-xl font-bold font-headings tracking-tight text-foreground uppercase">Create New Audience</h3>
              <p className="text-xs text-foreground/40 font-medium uppercase tracking-widest">Define who should see your ads</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 bg-muted/40 border border-border rounded-xl text-foreground/40 hover:text-foreground hover:bg-muted transition-all active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content - Scrollable */}
        <div className="p-8 space-y-10 overflow-y-auto custom-scrollbar flex-1">
          {/* Audience Name */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
               <label className="text-xs font-bold text-foreground/70 uppercase tracking-widest ml-1">Audience Name *</label>
               <span className="text-[10px] font-bold text-foreground/20 uppercase tracking-widest">Optional ID: AUD-{Date.now().toString().slice(-4)}</span>
            </div>
            <div className="relative group">
                <input
                  type="text"
                  placeholder="e.g. Mumbai Mobile Users 25—40"
                  className="w-full px-6 py-5 bg-muted/10 border border-border rounded-2xl text-lg outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all font-headings min-w-[300px] uppercase font-bold tracking-tight"
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 60))}
                />
                <span className="absolute bottom-5 right-6 text-[10px] font-bold text-foreground/30 uppercase tracking-widest">
                   {name.length}/60
                </span>
             </div>
          </div>

          {/* STEP 01: Gender Selector */}
          <div className="space-y-8">
             <div className="flex items-center gap-4 border-b border-border/10 pb-4">
                <div className="w-6 h-6 rounded-full bg-accent text-background flex items-center justify-center text-[10px] font-black">01</div>
                <div className="flex items-center gap-2">
                   <Users className="w-4 h-4 text-foreground/40" />
                   <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Gender</h4>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ml-10">
                {[
                  { id: "all", title: "All Genders", icon: LayoutGrid },
                  { id: "male", title: "Male", icon: User },
                  { id: "female", title: "Female", icon: UserPlus },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setGender(opt.id)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-4 p-8 bg-muted/10 border rounded-2xl transition-all group relative overflow-hidden",
                      gender === opt.id 
                        ? "bg-accent/10 border-accent/40 ring-1 ring-accent/30 shadow-glow-accent" 
                        : "border-border hover:border-accent/20"
                    )}
                  >
                    <div className={cn(
                      "p-3 rounded-xl mb-1 transition-colors",
                      gender === opt.id ? "bg-accent text-background" : "bg-muted text-foreground/40 group-hover:bg-accent/20 group-hover:text-accent"
                    )}>
                      <opt.icon className="w-5 h-5 font-bold" />
                    </div>
                    <span className="text-[11px] font-bold text-center leading-none uppercase tracking-tighter whitespace-nowrap">{opt.title}</span>
                  </button>
                ))}
             </div>
          </div>

          {/* STEP 02: Age Range Slider */}
          <div className="space-y-8">
             <div className="flex items-center justify-between border-b border-border/10 pb-4">
                <div className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-accent text-background flex items-center justify-center text-[10px] font-black">02</div>
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-bold text-foreground/40 uppercase tracking-widest leading-none">18+</span>
                       <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Age Range</h4>
                    </div>
                </div>
                <span className="text-sm font-bold text-accent font-headings tracking-widest uppercase">
                   {ageRange[0]} — {ageRange[1] === 65 ? "65+" : ageRange[1]} yrs
                </span>
             </div>
             
             <div className="ml-10 space-y-6">
                <div className="flex flex-col gap-2">
                   <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-[0.2em] mb-4">Age range: <span className="text-foreground">{ageRange[0]} — {ageRange[1] === 65 ? "65+" : ageRange[1]}</span> <span className="ml-auto float-right opacity-30 italic normal-case font-medium">years</span></p>
                   <div className="relative h-1 mb-8">
                      {/* Track */}
                      <div className="absolute w-full h-full bg-muted rounded-full overflow-hidden">
                         <div 
                          className="absolute h-full bg-accent transition-all duration-300" 
                          style={{ 
                            left: `${((ageRange[0] - 18) / (65 - 18)) * 100}%`,
                            width: `${((ageRange[1] - ageRange[0]) / (65 - 18)) * 100}%`
                          }}
                        />
                      </div>
                      
                      {/* Custom Dual Sliders */}
                      <input
                        type="range"
                        min="18"
                        max="65"
                        value={ageRange[0]}
                        onChange={(e) => setAgeRange([Math.min(parseInt(e.target.value), ageRange[1]), ageRange[1]])}
                        className="absolute w-full appearance-none bg-transparent pointer-events-none z-10 cursor-pointer h-1"
                        style={{ translate: '0 -50%' }}
                      />
                      <input
                        type="range"
                        min="18"
                        max="65"
                        value={ageRange[1]}
                        onChange={(e) => setAgeRange([ageRange[0], Math.max(parseInt(e.target.value), ageRange[0])])}
                        className="absolute w-full appearance-none bg-transparent pointer-events-none z-10 cursor-pointer h-1"
                        style={{ translate: '0 -50%' }}
                      />
                   </div>
                   <div className="flex justify-between px-1 text-[10px] font-bold text-foreground/20 uppercase tracking-widest pt-2">
                      <span>18</span><span>25</span><span>35</span><span>45</span><span>55</span><span>65+</span>
                   </div>
                </div>
             </div>
          </div>

          {/* STEP 03: Target Locations */}
          <div className="space-y-8">
             <div className="flex items-center gap-4 border-b border-border/10 pb-4">
                <div className="w-6 h-6 rounded-full bg-accent text-background flex items-center justify-center text-[10px] font-black">03</div>
                <div className="flex items-center gap-2">
                   <MapPin className="w-4 h-4 text-foreground/40" />
                   <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Target Locations</h4>
                </div>
             </div>
             
             <div className="ml-10 space-y-4">
                <button 
                  onClick={() => setShowMap(!showMap)}
                  className="w-full p-8 bg-muted/10 border border-dashed border-border rounded-2xl flex items-center justify-center gap-3 hover:border-accent/40 hover:bg-accent/5 transition-all group"
                >
                   <Plus className="w-5 h-5 text-foreground/40 group-hover:text-accent group-hover:scale-110 transition-all font-bold" />
                   <span className="text-sm font-bold text-foreground/40 group-hover:text-accent uppercase tracking-widest">Add Locations</span>
                </button>
                
                {showMap && (
                   <div className="animate-in slide-in-from-top-4 duration-500 overflow-hidden rounded-2xl border border-border mt-4">
                      <GeofenceMap onGeofenceChange={setGeofence} initialRadius={500} />
                   </div>
                )}
             </div>
          </div>

          {/* STEP 04: Interests */}
          <div className="space-y-8">
             <div className="flex items-center gap-4 border-b border-border/10 pb-4">
                <div className="w-6 h-6 rounded-full bg-accent text-background flex items-center justify-center text-[10px] font-black">04</div>
                <div className="flex items-center gap-2">
                   <Sparkles className="w-4 h-4 text-foreground/40" />
                   <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Interests</h4>
                </div>
             </div>
             
             <div className="ml-10">
                <p className="text-xs text-foreground/40 leading-relaxed font-medium uppercase tracking-tighter mb-6 ml-1">Target based on content users engage with.</p>
                <button className="w-full p-8 bg-muted/10 border border-dashed border-border rounded-2xl flex items-center justify-center gap-3 hover:border-accent/40 hover:bg-accent/5 transition-all group">
                   <Plus className="w-5 h-5 text-foreground/40 group-hover:text-accent font-bold" />
                   <span className="text-sm font-bold text-foreground/40 group-hover:text-accent uppercase tracking-widest">Add Interest</span>
                </button>
             </div>
          </div>

          {/* STEP 05: Behaviours */}
          <div className="space-y-8">
             <div className="flex items-center gap-4 border-b border-border/10 pb-4">
                <div className="w-6 h-6 rounded-full bg-accent text-background flex items-center justify-center text-[10px] font-black">05</div>
                <div className="flex items-center gap-2">
                   <TargetIcon className="w-4 h-4 text-foreground/40" />
                   <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Behaviours</h4>
                </div>
             </div>
             
             <div className="ml-10">
                <p className="text-xs text-foreground/40 leading-relaxed font-medium uppercase tracking-tighter mb-6 ml-1">Reach users based on real-world habits.</p>
                <button className="w-full p-8 bg-muted/10 border border-dashed border-border rounded-2xl flex items-center justify-center gap-3 hover:border-accent/40 hover:bg-accent/5 transition-all group">
                   <Plus className="w-5 h-5 text-foreground/40 group-hover:text-accent font-bold" />
                   <span className="text-sm font-bold text-foreground/40 group-hover:text-accent uppercase tracking-widest">Add Behaviour</span>
                </button>
             </div>
          </div>

          {/* STEP 06: Device & OS */}
          <div className="space-y-10 pb-10">
             <div className="flex items-center gap-4 border-b border-border/10 pb-4">
                <div className="w-6 h-6 rounded-full bg-accent text-background flex items-center justify-center text-[10px] font-black">06</div>
                <div className="flex items-center gap-2">
                   <Laptop className="w-4 h-4 text-foreground/40" />
                   <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Device & OS</h4>
                </div>
             </div>
             
             <div className="ml-10 space-y-10">
                {/* Device Type Grid */}
                <div className="space-y-6">
                   <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Device Type</p>
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                     {[
                        { id: "all", title: "All Devices", icon: LayoutGrid },
                        { id: "mobile", title: "Mobile", icon: Smartphone },
                        { id: "desktop", title: "Desktop", icon: Monitor },
                        { id: "tablet", title: "Tablet", icon: Tablet },
                     ].map((dev) => (
                        <button
                          key={dev.id}
                          onClick={() => setDeviceType(dev.id)}
                          className={cn(
                             "flex flex-col items-center justify-center gap-4 p-6 bg-muted/10 border rounded-2xl transition-all group relative",
                             deviceType === dev.id ? "bg-accent/10 border-accent/40 ring-1 ring-accent/30 shadow-glow-accent" : "border-border hover:border-accent/20"
                          )}
                        >
                           <dev.icon className={cn(
                             "w-5 h-5 mb-1 transition-colors",
                             deviceType === dev.id ? "text-accent" : "text-foreground/40 group-hover:text-accent"
                           )} />
                           <span className={cn(
                             "text-[10px] font-bold uppercase tracking-tighter transition-colors",
                             deviceType === dev.id ? "text-accent" : "text-foreground/40 group-hover:text-foreground"
                           )}>{dev.title}</span>
                        </button>
                     ))}
                   </div>
                </div>

                {/* OS Selection Grid */}
                <div className="space-y-6">
                   <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Operating System</p>
                   <div className="flex flex-wrap gap-2">
                      {[
                        { id: "all", title: "All OS" },
                        { id: "android", title: "Android" },
                        { id: "ios", title: "iOS" },
                        { id: "windows", title: "Windows" },
                        { id: "macos", title: "macOS" },
                        { id: "linux", title: "Linux" },
                      ].map((os) => (
                         <button
                           key={os.id}
                           onClick={() => setOperatingSystem(os.id)}
                           className={cn(
                             "px-6 py-2.5 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                             operatingSystem === os.id ? "bg-accent text-background border-accent shadow-glow-accent" : "bg-muted/10 border-border text-foreground/40 hover:border-accent/40 hover:text-foreground"
                           )}
                         >
                            {os.title}
                         </button>
                      ))}
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-8 bg-muted/10 border-t border-border shrink-0">
          <button 
            onClick={onClose}
            className="px-8 py-4 font-bold uppercase tracking-widest text-[11px] text-foreground/40 hover:text-foreground transition-all active:scale-95 hover:bg-muted/30 rounded-xl"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={!name}
            className="flex items-center gap-3 px-10 py-5 bg-accent text-background font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent disabled:opacity-30 disabled:pointer-events-none group uppercase tracking-widest text-[11px]"
          >
            Save Audience
          </button>
        </div>

        <style jsx global>{`
          /* Custom CSS for Age Range Sliders */
          input[type='range']::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 14px;
            height: 14px;
            background: #00E5FF;
            border-radius: 50%;
            border: 2px solid #000;
            pointer-events: auto;
            box-shadow: 0 0 10px rgba(0, 229, 255, 0.4);
            transition: all 0.2s ease;
          }
          input[type='range']::-webkit-slider-thumb:hover {
            transform: scale(1.2);
            box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);
          }
          input[type='range']::-moz-range-thumb {
            width: 14px;
            height: 14px;
            background: #00E5FF;
            border-radius: 50%;
            border: 2px solid #000;
            pointer-events: auto;
            box-shadow: 0 0 10px rgba(0, 229, 255, 0.4);
          }
        `}</style>
      </div>
    </div>
  );
}
