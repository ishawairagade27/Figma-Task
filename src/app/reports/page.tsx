"use client";
import { Download, Filter, Calendar } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const monthlyData = [
  { month: "Jan", revenue: 45000, leads: 320, conversions: 45 },
  { month: "Feb", revenue: 52000, leads: 380, conversions: 52 },
  { month: "Mar", revenue: 48000, leads: 350, conversions: 48 },
  { month: "Apr", revenue: 61000, leads: 420, conversions: 61 },
  { month: "May", revenue: 55000, leads: 390, conversions: 55 },
  { month: "Jun", revenue: 67000, leads: 450, conversions: 67 },
];

const categoryData = [
  { category: "Web", value: 45 },
  { category: "Mobile", value: 30 },
  { category: "Email", value: 15 },
  { category: "Social", value: 10 },
];

export default function ReportsPage() {
  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="h1 mb-2">Reports & Analytics</h1>
            <p>Track your business performance and insights</p>
          </div>
          <div className="flex items-center gap-3">
          <button className="chip chip-ghost">
            <Calendar size={16} />
            Last 6 Months
          </button>
          <button className="chip chip-ghost">
            <Filter size={16} />
            Filter
          </button>
          <button className="chip chip-primary">
            <Download size={16} />
            Export
          </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <div className="card stat-card">
          <div className="text-sm text-[#6B7280] mb-2 font-semibold uppercase tracking-wide">Total Revenue</div>
          <div className="text-3xl font-extrabold text-[#111827] mb-3">$328,000</div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-green">+12.5%</span>
            <span className="text-[#6B7280]">vs last period</span>
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Total Leads</div>
          <div className="text-3xl font-extrabold text-[#111827] mb-2">2,310</div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-green">+8.2%</span>
            <span className="text-[#6B7280]">vs last period</span>
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Conversion Rate</div>
          <div className="text-3xl font-extrabold text-[#111827] mb-2">14.2%</div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-green">+2.1%</span>
            <span className="text-[#6B7280]">vs last period</span>
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Avg. Deal Size</div>
          <div className="text-3xl font-extrabold text-[#111827] mb-2">$1,420</div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-green">+5.3%</span>
            <span className="text-[#6B7280]">vs last period</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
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
                  name="Revenue ($)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Leads & Conversions</h3>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="leads" fill="#3B82F6" name="Leads" />
                <Bar dataKey="conversions" fill="#10B981" name="Conversions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Lead Sources */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Lead Sources</h3>
        <div className="space-y-4">
          {categoryData.map((item) => (
            <div key={item.category} className="flex items-center gap-4">
              <div className="w-24 text-sm font-semibold text-[#374151]">{item.category}</div>
              <div className="flex-1">
                <div className="h-8 bg-gray-200 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-lg flex items-center justify-end pr-3"
                    style={{ width: `${item.value}%` }}
                  >
                    <span className="text-white text-xs font-semibold">{item.value}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
