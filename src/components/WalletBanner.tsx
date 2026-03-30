"use client";

import React from "react";
import { AlertCircle, MoveRight } from "lucide-react";
import { useWallet } from "@/context/WalletContext";
import Link from "next/link";

export default function WalletBanner() {
  const { status } = useWallet();

  if (status !== "EMPTY") return null;

  return (
    <div className="flex items-center justify-between p-4 px-6 bg-rose-500/10 border border-rose-500/20 rounded-2xl animate-pulse-slow">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-rose-500/20 rounded-full">
          <AlertCircle className="w-5 h-5 text-rose-500" />
        </div>
        <p className="text-sm font-medium text-rose-500/90 leading-relaxed max-w-2xl">
          Your impression wallet is empty. Your campaigns will not serve until you top up your wallet.
        </p>
      </div>
      <Link 
        href="/billing"
        className="flex items-center gap-2 px-4 py-2 bg-rose-500 text-white font-bold rounded-xl hover:bg-rose-600 active:scale-95 transition-all text-sm group"
      >
        Top up
        <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
