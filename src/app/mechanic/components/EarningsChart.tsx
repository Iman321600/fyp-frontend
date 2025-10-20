"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface ChartData {
  name: string; // Month name
  total: number; // Total earnings for that month
}

export function EarningsChart({ data }: { data: ChartData[] }) {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        {/* === NAYA GRADIENT ADD KIYA GAYA HAI === */}
        <defs>
          <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0.4} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `PKR ${value / 1000}k`}
        />
        <Tooltip
          cursor={{ fill: "#f3f4f6" }}
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-white p-2 shadow-sm">
                  <div className="flex flex-col">
                    <span className="text-xs uppercase text-gray-500">
                      {payload[0].payload.name}
                    </span>
                    <span className="font-bold text-gray-800">
                      PKR {payload[0].value?.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            }
            return null;
          }}
        />
        {/* === YAHAN GRADIENT USE KIYA GAYA HAI === */}
        <Bar dataKey="total" fill="url(#colorEarnings)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
