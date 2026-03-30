"use client";

import React, { useState } from "react";
import { 
  CreditCard, 
  Plus, 
  Zap, 
  History, 
  ChevronRight,
  TrendingUp,
  Download
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWallet } from "@/context/WalletContext";
import TopUpModal from "@/components/TopUpModal";

const transactions = [
  { id: "tx-1", date: "Mar 30, 2026", desc: "Wallet Top-up (Growth)", impressions: "50,000", amount: "$449.00", status: "Successful" },
  { id: "tx-2", date: "Mar 15, 2026", desc: "Wallet Top-up (Starter)", impressions: "10,000", amount: "$99.00", status: "Successful" },
  { id: "tx-3", date: "Feb 28, 2026", desc: "Wallet Top-up (Starter)", impressions: "10,000", amount: "$99.00", status: "Successful" },
];

export default function BillingPage() {
  const { balance, status } = useWallet();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Wallet Summary (4 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className={cn(
            "p-10 rounded-[2.5rem] border relative overflow-hidden transition-all duration-500",
            status === "EMPTY" 
              ? "bg-rose-500/10 border-rose-500/20 shadow-glow-rose" 
              : "bg-accent/10 border-accent/20 shadow-glow-accent"
          )}>
            <div className="relative z-10 flex flex-col h-full space-y-12">
               <div className="flex items-start justify-between">
                  <div className="space-y-4">
                     <div className="p-3 bg-background/50 border border-border/50 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                        <Zap className={cn("w-8 h-8", status === "EMPTY" ? "text-rose-500" : "text-accent")} />
                     </div>
                     <h3 className="text-sm font-bold text-foreground/40 uppercase tracking-widest leading-none">Impression Wallet</h3>
                  </div>
                  <span className={cn(
                    "px-4 py-1.5 text-[10px] font-bold border rounded-full uppercase tracking-widest",
                    status === "EMPTY" ? "bg-rose-500/20 text-rose-500 border-rose-500/30 shadow-glow-rose" : "bg-emerald-500/20 text-emerald-500 border-emerald-500/30"
                  )}>
                    {status}
                  </span>
               </div>

               <div className="space-y-2">
                  <p className="text-6xl font-bold font-headings text-foreground tracking-tighter leading-none">
                     {balance.toLocaleString()}
                  </p>
                  <p className="text-xs font-bold text-foreground/40 uppercase tracking-[0.3em]">Total Impressions Remaining</p>
               </div>

               <button 
                onClick={() => setIsModalOpen(true)}
                className={cn(
                  "w-full py-5 rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 shadow-lg",
                  status === "EMPTY" ? "bg-rose-500 text-white" : "bg-accent text-background"
                )}
               >
                 <Plus className="w-5 h-5" />
                 Top Up Wallet
               </button>
            </div>
            {/* Background Decoration */}
            <div className={cn(
              "absolute -bottom-20 -right-20 w-64 h-64 blur-[100px] opacity-20 rounded-full transition-colors duration-1000",
              status === "EMPTY" ? "bg-rose-500" : "bg-accent"
            )} />
          </div>

          <div className="p-8 bg-muted/20 border border-border rounded-3xl space-y-6">
             <div className="flex items-center gap-4">
                <div className="p-2 bg-accent/10 rounded-lg">
                   <TrendingUp className="w-4 h-4 text-accent" />
                </div>
                <h4 className="text-xs font-bold text-foreground/70 uppercase tracking-widest">Pricing Intelligence</h4>
             </div>
             <p className="text-sm text-foreground/40 leading-relaxed uppercase tracking-tighter font-bold">
                Cost per thousand (CPM) decreases as your package size increases. Scale your campaigns to unlock high-volume discounts.
             </p>
          </div>
        </div>

        {/* Right Side: Usage & Details (8 cols) */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-8">
           
           {/* Section 1: Payment Method Preview */}
           <div className="p-8 bg-muted/10 border border-border rounded-[2.5rem] flex items-center justify-between group hover:border-accent/40 transition-all">
              <div className="flex items-center gap-6">
                 <div className="p-5 bg-background border border-border rounded-2xl shadow-xl group-hover:shadow-glow-accent transition-all">
                    <CreditCard className="w-8 h-8 text-foreground/40 group-hover:text-accent transition-colors" />
                 </div>
                 <div className="space-y-1">
                    <h4 className="text-lg font-bold font-headings text-foreground uppercase">Default Payment Card</h4>
                    <p className="text-xs text-foreground/40 font-bold uppercase tracking-widest truncate max-w-[200px]">Visa Ending in •••• 4242</p>
                 </div>
              </div>
              <button className="px-6 py-3 bg-muted/20 border border-border rounded-xl text-xs font-bold uppercase tracking-widest text-foreground/40 hover:text-foreground transition-all">
                 Manage Card
              </button>
           </div>

           {/* Section 2: Transaction History */}
           <div className="bg-muted/10 border border-border rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-sm">
              <div className="p-8 border-b border-border bg-muted/20 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <History className="w-5 h-5 text-accent" />
                    <h4 className="text-xl font-bold font-headings text-foreground uppercase tracking-tight leading-none">Transaction History</h4>
                 </div>
                 <button className="flex items-center gap-2 text-[10px] font-bold text-foreground/40 uppercase tracking-widest hover:text-accent transition-all">
                    View All <ChevronRight className="w-3 h-3" />
                 </button>
              </div>
              
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                       <tr className="bg-muted/10 text-[10px] font-bold text-foreground/40 uppercase tracking-widest border-b border-border">
                          <th className="p-6">Date</th>
                          <th className="p-6">Description</th>
                          <th className="p-6">Added</th>
                          <th className="p-6">Amount</th>
                          <th className="p-6">Status</th>
                          <th className="p-6 text-right">Receipt</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                       {transactions.map((tx) => (
                          <tr key={tx.id} className="group hover:bg-accent/5 transition-all">
                             <td className="p-6">
                                <span className="text-xs font-bold text-foreground/70 uppercase tracking-tighter">{tx.date}</span>
                             </td>
                             <td className="p-6">
                                <span className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">{tx.desc}</span>
                             </td>
                             <td className="p-6">
                                <span className="text-xs font-bold text-emerald-500">+{tx.impressions}</span>
                             </td>
                             <td className="p-6 font-headings font-bold text-foreground">{tx.amount}</td>
                             <td className="p-6">
                                <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                   {tx.status}
                                </div>
                             </td>
                             <td className="p-6 text-right">
                                <button className="p-2 text-foreground/20 hover:text-accent transition-all">
                                   <Download className="w-5 h-5" />
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>

              {transactions.length === 0 && (
                 <div className="p-20 text-center space-y-4">
                    <History className="w-12 h-12 text-foreground/10 mx-auto" />
                    <p className="text-sm font-bold text-foreground/20 uppercase tracking-widest">No previous transactions found</p>
                 </div>
              )}
           </div>
        </div>
      </div>

      {/* Top Up Modal */}
      {isModalOpen && <TopUpModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
