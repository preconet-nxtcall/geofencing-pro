"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Target, 
  DollarSign, 
  Users, 
  FilePlus, 
  Eye,
  Rocket,
  Image as ImageIcon,
  Plus,
  MoveRight,
  TrendingUp,
  Activity,
  Calendar,
  Clock,
  Smartphone,
  Megaphone,
  Clapperboard,
  CheckCircle2,
  Navigation
} from "lucide-react";
import { cn } from "@/lib/utils";
import WalletBanner from "@/components/WalletBanner";

const steps = [
  { id: 1, name: "Campaign Setup", icon: Target },
  { id: 2, name: "Audience", icon: Users },
  { id: 3, name: "Creatives", icon: FilePlus },
  { id: 4, name: "Review", icon: Eye },
];

const goals = [
  { id: "leads", title: "Leads", icon: Target, desc: "Capture contact info from interested users" },
  { id: "sales", title: "Sales", icon: DollarSign, desc: "Drive purchase intent and conversions" },
  { id: "traffic", title: "Traffic", icon: Navigation, desc: "Maximise visits to your site or app" },
  { id: "apps", title: "App Promotions", icon: Smartphone, desc: "Get more installs and in-app actions" },
  { id: "brand", title: "Brand Awareness", icon: Megaphone, desc: "Reach a wide audience and stay top-of-mind" },
];

const campaignTypes = [
  { id: "display", title: "Display Creatives", icon: ImageIcon, desc: "Static or animated banner ads" },
  { id: "video", title: "Display Videos", icon: Clapperboard, desc: "Video ads across display network" },
];

export default function CreateCampaignPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    goal: "leads",
    type: "display",
    dailyImpressions: "",
    totalImpressions: "",
    startDate: "",
    endDate: "",
    timingType: "all-day",
    timezone: "UTC (Coordinated Universal Time)",
  });

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const calculateProgress = () => {
    let filled = 0;
    if (formData.name) filled += 30;
    if (formData.dailyImpressions) filled += 20;
    if (formData.startDate && formData.endDate) filled += 50;
    return filled;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* STICKY PREVIEW PANE (Left) */}
            <div className="lg:col-span-4 sticky top-10 space-y-6">
              <div className="p-8 bg-muted/10 border border-border rounded-[2.5rem] relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 p-4">
                  <span className="px-3 py-1 bg-accent/20 border border-accent/40 rounded-full text-[10px] font-bold text-accent uppercase tracking-tighter">
                    Preview Only
                  </span>
                </div>
                
                <h4 className="text-xs font-bold text-foreground/40 uppercase tracking-widest mb-10">Campaign Preview</h4>
                
                <div className="space-y-6 mb-12">
                   <div className="flex items-center gap-10">
                      <div className="relative">
                         <div className="w-16 h-16 rounded-full border-4 border-muted/50 flex items-center justify-center">
                            <span className="text-sm font-bold text-foreground font-headings">{calculateProgress()}%</span>
                         </div>
                         <svg className="absolute top-0 left-0 w-16 h-16 -rotate-90">
                           <circle
                             cx="32"
                             cy="32"
                             r="28"
                             className="fill-none stroke-accent stroke-[4]"
                             style={{
                               strokeDashoffset: (175 - (175 * calculateProgress()) / 100).toString(),
                               strokeDasharray: "175",
                               transition: "stroke-dashoffset 0.5s ease"
                             }}
                           />
                         </svg>
                      </div>
                      <div className="flex-1">
                         <h3 className="text-2xl font-bold font-headings text-foreground truncate uppercase tracking-tight leading-none mb-3">
                           {formData.name || "Untitled Campaign"}
                         </h3>
                         <p className="text-xs text-foreground/40 font-bold uppercase tracking-widest">Complete the form to proceed</p>
                      </div>
                   </div>

                   <div className="flex flex-wrap gap-2">
                       <span className={cn(
                         "px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-colors",
                         formData.goal ? "bg-accent/10 border-accent/20 text-accent" : "bg-muted/10 border-border text-foreground/20"
                       )}>
                         {formData.goal ? goals.find(g => g.id === formData.goal)?.title : "No goal yet"}
                       </span>
                       <span className={cn(
                         "px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-colors",
                         formData.type ? "bg-accent/10 border-accent/20 text-accent" : "bg-muted/10 border-border text-foreground/20"
                       )}>
                         {formData.type ? (formData.type === "display" ? "Display" : "Video") : "No type yet"}
                       </span>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-y-10 gap-x-6 border-t border-border pt-10">
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em]">Daily Impressions</p>
                      <p className="text-xl font-bold text-foreground font-headings">{formData.dailyImpressions || "—"}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em]">Total Impressions</p>
                      <p className="text-xl font-bold text-foreground font-headings">{formData.totalImpressions || "—"}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em]">Duration</p>
                      <p className="text-xl font-bold text-foreground font-headings">—</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em]">Status</p>
                      <p className="text-xl font-bold text-foreground font-headings uppercase">Draft</p>
                   </div>
                </div>

                <div className="mt-12 p-5 bg-accent/5 border border-accent/10 rounded-2xl flex items-center gap-4">
                   <div className="p-2 bg-accent/20 rounded-lg">
                      <Clock className="w-4 h-4 text-accent" />
                   </div>
                   <p className="text-[10px] font-bold text-foreground/60 leading-relaxed uppercase tracking-tighter">
                      Runs on your <span className="text-accent underline cursor-pointer">target audience&apos;s timezone</span> for maximum reach.
                   </p>
                </div>
              </div>
            </div>

            {/* SCROLLING FORM PANE (Right) */}
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-16 pb-20">
                {/* STEP 01: CAMPAIGN IDENTITY */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between pointer-events-none">
                     <div className="flex items-center gap-4">
                        <Plus className="w-5 h-5 text-accent" />
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Campaign Identity</h4>
                     </div>
                     <span className="text-[10px] font-extrabold text-foreground/20 uppercase tracking-[0.3em]">Step 01</span>
                  </div>
                  <div className="pl-9 space-y-4">
                     <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block ml-1">Campaign Name *</label>
                     <div className="relative group">
                        <input
                          type="text"
                          placeholder="e.g. Mumbai Summer Launch 2025"
                          className="w-full px-8 py-6 bg-muted/10 border border-border rounded-2xl text-xl outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all font-headings uppercase font-bold tracking-tight"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value.slice(0, 80) })}
                        />
                        <span className="absolute bottom-6 right-8 text-[10px] font-bold text-foreground/30 uppercase tracking-widest">
                           {formData.name.length}/80
                        </span>
                     </div>
                  </div>
                </div>

                {/* STEP 02: CAMPAIGN GOAL */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between pointer-events-none">
                     <div className="flex items-center gap-4">
                        <Target className="w-5 h-5 text-accent" />
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Campaign Goal</h4>
                     </div>
                     <span className="text-[10px] font-extrabold text-foreground/20 uppercase tracking-[0.3em]">Step 02</span>
                  </div>
                  <div className="pl-9 grid grid-cols-1 md:grid-cols-5 gap-4">
                    {goals.map((goal) => (
                      <button
                        key={goal.id}
                        onClick={() => setFormData({ ...formData, goal: goal.id })}
                        className={cn(
                          "flex flex-col items-center justify-center gap-4 p-8 bg-muted/10 border rounded-2xl transition-all group overflow-hidden relative",
                          formData.goal === goal.id 
                            ? "bg-accent/10 border-accent/40 ring-1 ring-accent/30 shadow-glow-accent" 
                            : "border-border hover:border-accent/30"
                        )}
                      >
                        <div className={cn(
                          "p-3 rounded-xl mb-2 transition-colors",
                          formData.goal === goal.id ? "bg-accent text-background" : "bg-muted text-foreground/40 group-hover:bg-accent/20 group-hover:text-accent"
                        )}>
                          <goal.icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold text-center leading-none uppercase tracking-tighter line-clamp-1">{goal.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* STEP 03: CAMPAIGN TYPE */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between pointer-events-none">
                     <div className="flex items-center gap-4">
                        <Activity className="w-5 h-5 text-accent" />
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Campaign Type</h4>
                     </div>
                     <span className="text-[10px] font-extrabold text-foreground/20 uppercase tracking-[0.3em]">Step 03</span>
                  </div>
                  <div className="pl-9 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {campaignTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({ ...formData, type: type.id })}
                        className={cn(
                          "flex flex-col p-8 bg-muted/10 border rounded-3xl transition-all group relative overflow-hidden",
                          formData.type === type.id 
                            ? "bg-accent/10 border-accent/40 ring-1 ring-accent/30 shadow-glow-accent" 
                            : "border-border hover:border-accent/30"
                        )}
                      >
                        <div className={cn(
                          "w-12 h-12 rounded-xl mb-6 flex items-center justify-center transition-colors shadow-2xl",
                          formData.type === type.id ? "bg-accent text-background" : "bg-muted text-foreground/40 group-hover:bg-accent/20 group-hover:text-accent"
                        )}>
                          <type.icon className="w-6 h-6" />
                        </div>
                        <h5 className="text-xl font-bold font-headings mb-2 text-foreground">{type.title}</h5>
                        <p className="text-xs text-foreground/40 leading-relaxed font-medium uppercase tracking-tighter">{type.desc}</p>
                        
                        {formData.type === type.id && (
                          <div className="absolute top-4 right-4">
                             <CheckCircle2 className="w-6 h-6 text-accent" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* STEP 04: DAILY IMPRESSIONS */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between pointer-events-none">
                     <div className="flex items-center gap-4">
                        <TrendingUp className="w-5 h-5 text-accent" />
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Daily Impressions</h4>
                     </div>
                     <span className="text-[10px] font-extrabold text-foreground/20 uppercase tracking-[0.3em]">Step 04</span>
                  </div>
                  <div className="pl-9 space-y-4">
                     <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block ml-1">How many impressions per day? *</label>
                     <div className="relative group">
                        <input
                          type="number"
                          placeholder="e.g. 10000"
                          className="w-full px-8 py-6 bg-muted/10 border border-border rounded-2xl text-xl outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all font-headings uppercase font-bold tracking-tight"
                          value={formData.dailyImpressions}
                          onChange={(e) => setFormData({ ...formData, dailyImpressions: e.target.value })}
                        />
                     </div>
                  </div>
                </div>

                {/* STEP 05: CAMPAIGN SCHEDULE */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between pointer-events-none">
                     <div className="flex items-center gap-4">
                        <Calendar className="w-5 h-5 text-accent" />
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Campaign Schedule</h4>
                     </div>
                     <span className="text-[10px] font-extrabold text-foreground/20 uppercase tracking-[0.3em]">Step 05</span>
                  </div>
                  <div className="pl-9 grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-4">
                        <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block ml-1">Start Date *</label>
                        <div className="relative group">
                          <input
                            type="date"
                            className="w-full px-8 py-6 bg-muted/10 border border-border rounded-2xl text-lg outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all dark:[color-scheme:dark]"
                            value={formData.startDate}
                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                          />
                        </div>
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block ml-1">End Date *</label>
                        <div className="relative group">
                          <input
                            type="date"
                            className="w-full px-8 py-6 bg-muted/10 border border-border rounded-2xl text-lg outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all dark:[color-scheme:dark]"
                            value={formData.endDate}
                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                          />
                        </div>
                     </div>
                  </div>
                </div>

                {/* STEP 06: CAMPAIGN TIMING */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between pointer-events-none">
                     <div className="flex items-center gap-4">
                        <Clock className="w-5 h-5 text-accent" />
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Campaign Timing</h4>
                     </div>
                     <span className="text-[10px] font-extrabold text-foreground/20 uppercase tracking-[0.3em]">Step 06</span>
                  </div>
                  <div className="pl-9 space-y-6">
                    <div className="grid grid-cols-1 gap-4">
                      {[
                        { id: "all-day", title: "Run All Day", desc: "24 hours, every day of the campaign" },
                        { id: "specific", title: "Specific Days", desc: "Requires campaign duration of 7+ days" },
                        { id: "custom", title: "Custom Hours", desc: "Set specific hours to run each day" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setFormData({ ...formData, timingType: opt.id })}
                          className={cn(
                            "flex items-center justify-between p-6 bg-muted/10 border rounded-2xl transition-all",
                            formData.timingType === opt.id ? "border-accent shadow-glow-accent/10" : "border-border hover:border-accent/30"
                          )}
                        >
                          <div className="flex items-center gap-6">
                             <div className={cn(
                               "w-4 h-4 rounded-full border-2 transition-all",
                               formData.timingType === opt.id ? "bg-accent border-accent" : "border-foreground/20"
                             )} />
                             <div className="text-left">
                                <h5 className="font-bold text-foreground leading-none mb-2">{opt.title}</h5>
                                <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest leading-none">{opt.desc}</p>
                             </div>
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    <div className="pt-8 space-y-4">
                       <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block ml-1">Campaign Timezone</label>
                       <p className="text-xs text-foreground/40 leading-relaxed font-medium uppercase tracking-tighter mb-4">
                          Stats are tracked daily based on this timezone. Select the timezone of your target audience.
                       </p>
                       <select 
                        className="w-full px-8 py-6 bg-muted/10 border border-border rounded-2xl text-lg outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all appearance-none cursor-pointer font-headings"
                        value={formData.timezone}
                        onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                       >
                          <option>UTC (Coordinated Universal Time)</option>
                          <option>IST (Indian Standard Time)</option>
                          <option>EST (Eastern Standard Time)</option>
                          <option>PST (Pacific Standard Time)</option>
                       </select>
                    </div>
                  </div>
                </div>

                {/* Final Proceed Button */}
                <div className="pt-10 flex justify-end">
                    <button 
                      onClick={nextStep}
                      className="px-10 py-6 bg-accent text-background font-black uppercase tracking-widest rounded-[2rem] hover:scale-105 active:scale-95 transition-all shadow-glow-accent group flex items-center gap-4 text-sm"
                    >
                      Proceed to Audience
                      <MoveRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="p-20 text-center space-y-6">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto border border-accent/20">
               <Users className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold font-headings uppercase tracking-tight">Select Audience Segment</h3>
            <p className="text-foreground/40 max-w-sm mx-auto uppercase text-xs font-bold tracking-[0.2em]">Step 2: Audience Builder Logic Ready</p>
            <button onClick={prevStep} className="text-xs text-foreground/40 font-bold uppercase tracking-[0.3em] hover:text-accent transition-colors pt-10">Back to Setup</button>
          </div>
        );
      default:
        return (
          <div className="p-20 text-center space-y-6">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto border border-accent/20 animate-pulse">
               <Rocket className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold font-headings uppercase tracking-tight">Coming Soon</h3>
            <p className="text-foreground/40 max-w-sm mx-auto uppercase text-xs font-bold tracking-[0.2em]">Next phases being deployed</p>
            <button onClick={prevStep} className="text-xs text-foreground/40 font-bold uppercase tracking-[0.3em] hover:text-accent transition-colors pt-10">Go Back</button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* STICKY TOP NAV BAR */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border mb-12">
        <div className="max-w-[1500px] mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <Link href="/campaigns" className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] hover:text-accent transition-colors">Campaigns</Link>
              <span className="text-[10px] text-foreground/20 font-bold tracking-widest uppercase">›</span>
              <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">Create Campaign</span>
            </div>
            <p className="text-foreground/40 text-[11px] font-medium leading-none uppercase tracking-tighter">Set up a new geofencing campaign</p>
          </div>

          <div className="flex items-center gap-12 mr-10 relative">
             <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-border px-8" />
             <div 
               className="absolute top-1/2 left-0 h-[2px] bg-accent -translate-y-1/2 z-0 transition-all duration-700" 
               style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
             />
             
             {steps.map((step) => {
               const isCompleted = currentStep > step.id;
               const isActive = currentStep === step.id;
               return (
                 <div key={step.id} className="relative z-10 flex items-center gap-4 group cursor-pointer" onClick={() => step.id < currentStep && setCurrentStep(step.id)}>
                   <div className={cn(
                     "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-2 font-bold font-headings text-sm",
                     isCompleted ? "bg-accent border-accent text-background scale-90" : 
                     isActive ? "bg-background border-accent text-accent scale-110 shadow-glow-accent" : 
                     "bg-background border-muted text-foreground/20"
                   )}>
                     {isCompleted ? "✓" : step.id}
                   </div>
                   {!isActive && !isCompleted && (
                     <span className="text-[10px] font-bold text-foreground/10 uppercase tracking-widest hidden xl:block">{step.name}</span>
                   )}
                   {isActive && (
                     <span className="text-[10px] font-bold text-foreground uppercase tracking-widest whitespace-nowrap">{step.name}</span>
                   )}
                 </div>
               );
             })}
          </div>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-8">
        <WalletBanner />
        
        {renderStepContent()}
      </div>
    </div>
  );
}
