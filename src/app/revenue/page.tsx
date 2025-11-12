"use client";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, DollarSign, Users, Target } from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 45000, expenses: 28000, profit: 17000 },
  { month: "Feb", revenue: 52000, expenses: 30000, profit: 22000 },
  { month: "Mar", revenue: 48000, expenses: 29000, profit: 19000 },
  { month: "Apr", revenue: 61000, expenses: 32000, profit: 29000 },
  { month: "May", revenue: 55000, expenses: 31000, profit: 24000 },
  { month: "Jun", revenue: 67000, expenses: 35000, profit: 32000 },
  { month: "Jul", revenue: 72000, expenses: 38000, profit: 34000 },
  { month: "Aug", revenue: 68000, expenses: 36000, profit: 32000 },
];

const topProducts = [
  { name: "Product A", revenue: 125000, growth: "+15%" },
  { name: "Product B", revenue: 98000, growth: "+8%" },
  { name: "Product C", revenue: 76000, growth: "+22%" },
  { name: "Product D", revenue: 54000, growth: "-3%" },
];

export default function RevenuePage() {
  const totalRevenue = revenueData.reduce((sum, d) => sum + d.revenue, 0);
  const totalProfit = revenueData.reduce((sum, d) => sum + d.profit, 0);
  const avgMonthly = Math.round(totalRevenue / revenueData.length);

  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <div>
          <h1 className="h1 mb-2">Revenue Overview</h1>
          <p>Track your revenue, expenses, and profit margins</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[#6B7280]">Total Revenue</div>
            <DollarSign size={20} className="text-blue-500" />
          </div>
          <div className="text-3xl font-extrabold text-[#111827] mb-2">
            ${totalRevenue.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-green">+18.5%</span>
            <span className="text-[#6B7280]">vs last period</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[#6B7280]">Total Profit</div>
            <TrendingUp size={20} className="text-green-500" />
          </div>
          <div className="text-3xl font-extrabold text-[#111827] mb-2">
            ${totalProfit.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-green">+22.1%</span>
            <span className="text-[#6B7280]">vs last period</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[#6B7280]">Avg. Monthly</div>
            <Target size={20} className="text-purple-500" />
          </div>
          <div className="text-3xl font-extrabold text-[#111827] mb-2">
            ${avgMonthly.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-green">+12.3%</span>
            <span className="text-[#6B7280]">vs last period</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[#6B7280]">Profit Margin</div>
            <Users size={20} className="text-orange-500" />
          </div>
          <div className="text-3xl font-extrabold text-[#111827] mb-2">
            {Math.round((totalProfit / totalRevenue) * 100)}%
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-green">+2.4%</span>
            <span className="text-[#6B7280]">vs last period</span>
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Revenue & Profit Trend</h3>
        <div style={{ width: "100%", height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#colorRevenue)"
                name="Revenue"
              />
              <Area
                type="monotone"
                dataKey="profit"
                stroke="#10B981"
                fillOpacity={1}
                fill="url(#colorProfit)"
                name="Profit"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Products */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Top Revenue Sources</h3>
          <div className="space-y-4">
            {topProducts.map((product, idx) => (
              <div key={product.name} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-[#111827]">{product.name}</div>
                    <div className="text-sm text-[#6B7280]">${product.revenue.toLocaleString()}</div>
                  </div>
                </div>
                <span
                  className={`text-sm font-semibold ${
                    product.growth.startsWith("+") ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {product.growth}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Revenue Breakdown</h3>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  name="Revenue"
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#EF4444"
                  strokeWidth={2}
                  name="Expenses"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
