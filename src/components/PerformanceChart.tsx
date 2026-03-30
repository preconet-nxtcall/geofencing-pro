"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Mon", impressions: 4000, clicks: 2400 },
  { name: "Tue", impressions: 3000, clicks: 1398 },
  { name: "Wed", impressions: 2000, clicks: 9800 },
  { name: "Thu", impressions: 2780, clicks: 3908 },
  { name: "Fri", impressions: 1890, clicks: 4800 },
  { name: "Sat", impressions: 2390, clicks: 3800 },
  { name: "Sun", impressions: 3490, clicks: 4300 },
];

export default function PerformanceChart() {
  return (
    <div className="w-full h-[400px] p-6 bg-muted/20 border border-border rounded-2xl group hover:border-accent/40 transition-all">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-bold font-headings text-foreground uppercase tracking-tight">Performance Over Time</h3>
          <p className="text-xs text-foreground/50">Impressions vs. Clicks (Weekly Overview)</p>
        </div>
      </div>
      
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis 
              dataKey="name" 
              stroke="#64748b" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "#0a0e14", 
                borderColor: "#1e293b", 
                borderRadius: "12px",
                color: "#ffffff"
              }}
              itemStyle={{ color: "#00d4ff" }}
            />
            <Line 
              type="monotone" 
              dataKey="impressions" 
              stroke="#00d4ff" 
              strokeWidth={3} 
              dot={{ r: 4, fill: "#00d4ff" }} 
              activeDot={{ r: 6, fill: "#ffffff", stroke: "#00d4ff", strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="clicks" 
              stroke="#ef4444" 
              strokeWidth={2} 
              dot={{ r: 0 }} 
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
