"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface WalletContextType {
  balance: number;
  status: "EMPTY" | "ACTIVE";
  topUp: (amount: number) => void;
  isLoading: boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [balance, setBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize balance (mock persistent value)
  useEffect(() => {
    const savedBalance = localStorage.getItem("geofencing_wallet_balance");
    if (savedBalance) {
      setTimeout(() => setBalance(parseInt(savedBalance)), 0);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(false);
  }, []);

  const topUp = (amount: number) => {
    setBalance((prev) => {
      const newBalance = prev + amount;
      localStorage.setItem("geofencing_wallet_balance", newBalance.toString());
      return newBalance;
    });
  };

  const status = balance === 0 ? "EMPTY" : "ACTIVE";

  return (
    <WalletContext.Provider value={{ balance, status, topUp, isLoading }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
