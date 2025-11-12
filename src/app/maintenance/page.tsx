"use client";
import { Plus, Search, Filter, Clock, AlertCircle, CheckCircle, XCircle } from "lucide-react";

const tickets = [
  {
    id: "TKT-001",
    title: "Login issue on mobile app",
    description: "Users unable to login using mobile application",
    priority: "High",
    status: "Open",
    assignee: "John Doe",
    created: "2024-04-10",
    updated: "2 hours ago",
  },
  {
    id: "TKT-002",
    title: "Payment gateway timeout",
    description: "Payment processing fails intermittently",
    priority: "Critical",
    status: "In Progress",
    assignee: "Jane Smith",
    created: "2024-04-09",
    updated: "1 hour ago",
  },
  {
    id: "TKT-003",
    title: "Dashboard loading slow",
    description: "Dashboard takes more than 10 seconds to load",
    priority: "Medium",
    status: "Open",
    assignee: "Mike Johnson",
    created: "2024-04-08",
    updated: "5 hours ago",
  },
  {
    id: "TKT-004",
    title: "Email notifications not sending",
    description: "Users not receiving email notifications",
    priority: "High",
    status: "Resolved",
    assignee: "Sarah Williams",
    created: "2024-04-07",
    updated: "1 day ago",
  },
  {
    id: "TKT-005",
    title: "Report export failing",
    description: "Unable to export reports in PDF format",
    priority: "Medium",
    status: "Open",
    assignee: "Tom Brown",
    created: "2024-04-06",
    updated: "3 days ago",
  },
  {
    id: "TKT-006",
    title: "API rate limit error",
    description: "Getting 429 errors on API calls",
    priority: "Critical",
    status: "In Progress",
    assignee: "Jane Smith",
    created: "2024-04-05",
    updated: "30 min ago",
  },
];

function TicketCard({ ticket }: { ticket: typeof tickets[0] }) {
  const priorityColors = {
    Critical: "bg-red-100 text-red-700",
    High: "bg-orange-100 text-orange-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-blue-100 text-blue-700",
  };

  const statusIcons = {
    Open: <AlertCircle size={16} className="text-orange-500" />,
    "In Progress": <Clock size={16} className="text-blue-500" />,
    Resolved: <CheckCircle size={16} className="text-green-500" />,
    Closed: <XCircle size={16} className="text-gray-500" />,
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-extrabold text-[#111827]">{ticket.title}</h3>
            <span className={`badge ${priorityColors[ticket.priority as keyof typeof priorityColors]}`}>
              {ticket.priority}
            </span>
            <span className="flex items-center gap-1 text-sm text-[#6B7280]">
              {statusIcons[ticket.status as keyof typeof statusIcons]}
              {ticket.status}
            </span>
          </div>
          <p className="text-sm text-[#6B7280] mb-3">{ticket.description}</p>
          <div className="flex items-center gap-4 text-xs text-[#6B7280]">
            <span>ID: {ticket.id}</span>
            <span>•</span>
            <span>Assigned to: {ticket.assignee}</span>
            <span>•</span>
            <span>Updated: {ticket.updated}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
        <button className="btn-soft text-sm">View Details</button>
        <button className="btn-soft text-sm">Assign</button>
        {ticket.status !== "Resolved" && ticket.status !== "Closed" && (
          <button className="btn-blue text-sm ml-auto">Resolve</button>
        )}
      </div>
    </div>
  );
}

export default function MaintenancePage() {
  const stats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "Open").length,
    inProgress: tickets.filter((t) => t.status === "In Progress").length,
    resolved: tickets.filter((t) => t.status === "Resolved").length,
  };

  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="h1 mb-2">Maintenance & Tickets</h1>
            <p>Track and manage support tickets and maintenance requests</p>
          </div>
          <button className="btn-blue">
            <Plus size={16} />
            Create Ticket
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-4">
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Total Tickets</div>
          <div className="text-3xl font-extrabold text-[#111827]">{stats.total}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Open</div>
          <div className="text-3xl font-extrabold text-orange-600">{stats.open}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">In Progress</div>
          <div className="text-3xl font-extrabold text-blue-600">{stats.inProgress}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Resolved</div>
          <div className="text-3xl font-extrabold text-green-600">{stats.resolved}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[280px]">
            <input
              type="text"
              placeholder="Search tickets..."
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
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
            <option>Closed</option>
          </select>
          <select className="input-search min-w-[140px]">
            <option>All Priority</option>
            <option>Critical</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      {/* Tickets Grid */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {tickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </div>
  );
}
