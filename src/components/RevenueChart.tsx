"use client";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { name: "Jan", profit: 32000, loss: 15000 },
  { name: "Feb", profit: 12000, loss: 6000 },
  { name: "Mar", profit: 18000, loss: 11000 },
  { name: "Apr", profit: 14000, loss: 5000 },
];

export default function RevenueChart() {
  return (
    <div className="h-full flex flex-col w-full">
      {/* Header: title + month pill + legend dots (Figma-like) */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-lg font-semibold">Revenue</div>
          <div className="text-sm mt-1">
            <span className="font-semibold">$86,400.12</span>{" "}
            <span className="text-green-600">+10%</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="badge badge-gray">Month</span>
          <span className="text-xs text-gray-600 flex items-center gap-2">
            <span className="legend-dot" style={{ background: "#2563EB" }} />
            Profit
            <span className="legend-dot" style={{ background: "#93C5FD" }} />
            Loss
          </span>
        </div>
      </div>

      {/* FIX: parent height locked so ResponsiveContainer renders */}
      <div style={{ width: "100%", height: 320 }} className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={6} barSize={26}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tickLine={false} />
            <YAxis tickLine={false} width={36} />
            <Tooltip />
            <Bar dataKey="profit" fill="#2563EB" radius={[10, 10, 0, 0]} />
            <Bar dataKey="loss" fill="#93C5FD" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
