"use client";

import React, { useState } from "react";
import { X, ShieldCheck, CreditCard, CheckCircle2, ChevronRight, Zap, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWallet } from "@/context/WalletContext";

interface TopUpModalProps {
  onClose: () => void;
}

const packages = [
  { id: "pkg-1", name: "Starter", impressions: 10000, price: 99, disc: "0%" },
  { id: "pkg-2", name: "Growth", impressions: 50000, price: 449, disc: "10%" },
  { id: "pkg-3", name: "Scale", impressions: 100000, price: 799, disc: "20%" },
  { id: "pkg-4", name: "Enterprise", impressions: 500000, price: 3499, disc: "30%" },
];

export default function TopUpModal({ onClose }: TopUpModalProps) {
  const { topUp } = useWallet();
  const [selectedPkg, setSelectedPkg] = useState(packages[1]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment gateway delay
    setTimeout(() => {
      topUp(selectedPkg.impressions);
      setIsProcessing(false);
      setIsSuccess(true);
      // Close after some time
      setTimeout(onClose, 2000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl animate-in fade-in duration-300">
        <div className="w-full max-w-md bg-background border border-border rounded-[2.5rem] p-10 text-center space-y-6 animate-in zoom-in-95 duration-300 shadow-glow-emerald border-emerald-500/20">
          <div className="relative mx-auto w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 animate-in zoom-in duration-500" />
            <div className="absolute inset-0 bg-emerald-500/5 blur-[30px] rounded-full" />
          </div>
          <h3 className="text-3xl font-bold font-headings uppercase text-foreground">Top-up Successful!</h3>
          <p className="text-foreground/50 leading-relaxed uppercase tracking-widest text-xs font-bold">
            {selectedPkg.impressions.toLocaleString()} impressions added to your wallet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl bg-background border border-border rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col md:flex-row">
        
        {/* Left Side: Packages */}
        <div className="flex-1 p-8 space-y-8 bg-muted/10 border-r border-border">
          <div className="flex items-center justify-between">
             <div className="space-y-1">
                <h3 className="text-2xl font-bold font-headings text-foreground uppercase tracking-tight">Select Package</h3>
                <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Choose your capacity</p>
             </div>
             <button onClick={onClose} className="md:hidden p-2 text-foreground/40"><X /></button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => setSelectedPkg(pkg)}
                className={cn(
                  "p-5 text-left border rounded-2xl transition-all flex items-center justify-between group relative overflow-hidden",
                  selectedPkg.id === pkg.id 
                    ? "bg-accent/10 border-accent/40 ring-1 ring-accent/30 shadow-glow-accent" 
                    : "bg-background border-border hover:border-accent/20"
                )}
              >
                <div className="flex items-center gap-4 relative z-10">
                   <div className={cn(
                     "p-3 rounded-xl transition-colors",
                     selectedPkg.id === pkg.id ? "bg-accent text-background" : "bg-muted text-foreground/40"
                   )}>
                      <Zap className="w-5 h-5" />
                   </div>
                   <div>
                      <h4 className="font-bold text-foreground">{pkg.name}</h4>
                      <p className="text-xs text-foreground/40 leading-none mt-1 font-bold">{pkg.impressions.toLocaleString()} IMP</p>
                   </div>
                </div>
                <div className="text-right relative z-10">
                   <p className="text-xl font-bold font-headings text-foreground">${pkg.price}</p>
                   {pkg.disc !== "0%" && <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest leading-none">-{pkg.disc} Saved</span>}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Payment Placeholder */}
        <div className="w-full md:w-[400px] p-8 space-y-8 flex flex-col">
          <div className="flex items-center justify-between">
             <div className="space-y-1">
                <h3 className="text-2xl font-bold font-headings text-foreground uppercase tracking-tight">Checkout</h3>
                <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Secure Payment Gateway</p>
             </div>
             <button 
                onClick={onClose}
                className="hidden md:block p-3 bg-muted/40 border border-border rounded-xl text-foreground/40 hover:text-foreground hover:bg-muted transition-all active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
          </div>

          <div className="flex-1 space-y-6">
            {/* Payment Placeholder UI */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Card Details</label>
              <div className="p-4 bg-muted/20 border border-border rounded-xl space-y-4">
                 <div className="relative group">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-accent" />
                    <input type="text" placeholder="Card Number" className="w-full pl-10 pr-4 py-2 bg-transparent border-none text-sm outline-none font-mono" defaultValue="4242 4242 4242 4242" readOnly />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY" className="bg-transparent border-none text-sm outline-none p-2 font-mono" defaultValue="12/28" readOnly />
                    <input type="text" placeholder="CVC" className="bg-transparent border-none text-sm outline-none p-2 font-mono text-right" defaultValue="422" readOnly />
                 </div>
              </div>
            </div>

            <div className="p-6 bg-accent/5 border border-dashed border-accent/20 rounded-2xl space-y-3">
               <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-foreground/40">
                  <span>Subtotal</span>
                  <span>${selectedPkg.price}.00</span>
               </div>
               <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-foreground/40">
                  <span>Processing (1.5%)</span>
                  <span>$0.00</span>
               </div>
               <div className="h-[1px] bg-border my-2" />
               <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-widest">Total Amount</span>
                  <span className="text-2xl font-bold font-headings text-accent">${selectedPkg.price}.00</span>
               </div>
            </div>
          </div>

          <button 
            disabled={isProcessing}
            onClick={handlePayment}
            className="w-full py-5 bg-accent text-background font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-glow-accent group relative overflow-hidden disabled:opacity-50 disabled:pointer-events-none"
          >
            {isProcessing ? (
              <div className="flex items-center justify-center gap-3">
                 <Loader2 className="w-5 h-5 animate-spin" />
                 <span className="uppercase tracking-widest text-sm">Processing...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3">
                 <ShieldCheck className="w-5 h-5" />
                 <span className="uppercase tracking-widest text-sm">Confirm & Top Up</span>
                 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
