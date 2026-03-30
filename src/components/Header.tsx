"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useWallet } from "@/context/WalletContext";
import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon, Search, Bell, Menu } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuToggle?: () => void;
}

export default function Header({ title, subtitle, onMenuToggle }: HeaderProps) {
  const { balance, status } = useWallet();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:h-16 px-6 py-4 md:py-0 border-b border-border bg-background sticky top-0 z-10 transition-all">
      <div className="flex items-center gap-4">
        {onMenuToggle && (
          <button 
            onClick={onMenuToggle}
            className="md:hidden p-2 -ml-2 rounded-xl text-foreground/60 hover:text-accent hover:bg-accent/10 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        )}
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-foreground font-headings uppercase line-clamp-1">{title}</h1>
          {subtitle && <p className="text-xs text-foreground/50 hidden md:block">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="relative group hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40 group-focus-within:text-accent transition-colors" />
          <input
            type="text"
            placeholder="Search platform..."
            className="w-64 pl-10 pr-4 py-2 text-sm bg-muted/30 border border-border rounded-xl outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all ring-offset-background"
          />
        </div>

        {/* Impression Wallet Badge */}
        <div className={cn(
          "flex items-center gap-2 px-3 py-1.5 border rounded-xl transition-all whitespace-nowrap",
          status === "EMPTY" ? "bg-red-500/5 border-red-500/20" : "bg-accent/5 border-accent/20"
        )}>
          <span className="text-[10px] md:text-xs font-bold text-foreground/70 font-headings tracking-tighter">
            {balance.toLocaleString()} IMP
          </span>
          <span className={cn(
            "px-1.5 py-0.5 text-[8px] md:text-[9px] font-bold border rounded uppercase tracking-wider",
            status === "EMPTY" ? "bg-red-500/20 text-red-500 border-red-500/30" : "bg-accent/20 text-accent border-accent/30"
          )}>
            {status}
          </span>
        </div>

        {/* Global Actions */}
        <div className="flex items-center gap-2">
          <button className="p-2 text-foreground/60 hover:text-accent hover:bg-accent/10 rounded-lg transition-all relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border border-background shadow-glow-accent" />
          </button>
          <button 
            onClick={toggleTheme}
            className="p-2 text-foreground/60 hover:text-accent hover:bg-accent/10 rounded-lg transition-all"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
