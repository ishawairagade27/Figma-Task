"use client";
import { Search, Filter, Plus, Mail, Phone, User } from "lucide-react";
import { useState } from "react";

const leads = [
  { name: "Andrew Peterson", email: "andrewp@gmail.com", phone: "9876543210", status: "New" },
  { name: "Sarah Lewis", email: "sarahlewis@gmail.com", phone: "9998877665", status: "In Progress" },
  { name: "John Carter", email: "johncarter@gmail.com", phone: "8887766554", status: "Closed" },
  { name: "Emma Watson", email: "emma.watson@gmail.com", phone: "9876501234", status: "New" },
  { name: "Michael Brown", email: "michaelb@gmail.com", phone: "9080706050", status: "In Progress" },
  { name: "Rachel Green", email: "rachel.green@gmail.com", phone: "9090909090", status: "Closed" },
];

function LeadCard({ lead }: { lead: typeof leads[0] }) {
  const statusConfig = {
    New: { bg: "badge-green", text: "New" },
    "In Progress": { bg: "badge-yellow", text: "In Progress" },
    Closed: { bg: "badge-gray", text: "Closed" },
  };

  const config = statusConfig[lead.status as keyof typeof statusConfig] || statusConfig.New;

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
            {lead.name.charAt(0)}
          </div>
          <div>
            <div className="font-extrabold text-lg text-[#111827]">{lead.name}</div>
            <div className="text-xs text-[#6B7280]">Lead ID: #{lead.phone.slice(-4)}</div>
          </div>
        </div>
        <span className={`badge ${config.bg}`}>{config.text}</span>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-sm text-[#6B7280]">
          <Mail size={14} />
          <span className="truncate">{lead.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#6B7280]">
          <Phone size={14} />
          <span>{lead.phone}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2">
        <button className="btn-soft text-xs flex-1">View Details</button>
        <button className="btn-soft text-xs">Contact</button>
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === "New").length,
    inProgress: leads.filter((l) => l.status === "In Progress").length,
    closed: leads.filter((l) => l.status === "Closed").length,
  };

  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="h1">Leads</h1>
            <p>Track and manage your sales leads</p>
          </div>
          <button className="btn-blue">
            <Plus size={16} />
            Add Lead
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Total Leads</div>
          <div className="text-2xl font-extrabold text-[#111827]">{stats.total}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">New</div>
          <div className="text-2xl font-extrabold text-green-600">{stats.new}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">In Progress</div>
          <div className="text-2xl font-extrabold text-orange-600">{stats.inProgress}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Closed</div>
          <div className="text-2xl font-extrabold text-blue-600">{stats.closed}</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[280px]">
            <input
              type="text"
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-search pl-11"
            />
            <Search className="search-icon" size={18} />
          </div>
          <button className="btn-soft whitespace-nowrap">
            <Filter size={16} />
            Filter
          </button>
          <select className="input-search min-w-[140px]">
            <option>All Status</option>
            <option>New</option>
            <option>In Progress</option>
            <option>Closed</option>
          </select>
        </div>
      </div>

      {/* Leads Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {leads.map((lead) => (
          <LeadCard key={lead.email} lead={lead} />
        ))}
      </div>
    </div>
  );
}
