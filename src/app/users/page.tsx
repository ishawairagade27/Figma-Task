"use client";
import { Plus, Search, MoreVertical, Edit, Trash2, Shield } from "lucide-react";

const users = [
  {
    id: "USR-001",
    name: "John Doe",
    email: "john.doe@company.com",
    role: "Admin",
    status: "Active",
    lastActive: "2 hours ago",
    avatar: "https://i.pravatar.cc/80?img=12",
  },
  {
    id: "USR-002",
    name: "Jane Smith",
    email: "jane.smith@company.com",
    role: "Manager",
    status: "Active",
    lastActive: "5 hours ago",
    avatar: "https://i.pravatar.cc/80?img=36",
  },
  {
    id: "USR-003",
    name: "Mike Johnson",
    email: "mike.j@company.com",
    role: "Editor",
    status: "Active",
    lastActive: "1 day ago",
    avatar: "https://i.pravatar.cc/80?img=14",
  },
  {
    id: "USR-004",
    name: "Sarah Williams",
    email: "sarah.w@company.com",
    role: "Viewer",
    status: "Inactive",
    lastActive: "3 days ago",
    avatar: "https://i.pravatar.cc/80?img=28",
  },
  {
    id: "USR-005",
    name: "Tom Brown",
    email: "tom.brown@company.com",
    role: "Editor",
    status: "Active",
    lastActive: "30 min ago",
    avatar: "https://i.pravatar.cc/80?img=45",
  },
  {
    id: "USR-006",
    name: "Emily Davis",
    email: "emily.d@company.com",
    role: "Manager",
    status: "Active",
    lastActive: "1 hour ago",
    avatar: "https://i.pravatar.cc/80?img=52",
  },
];

const roles = [
  { name: "Admin", description: "Full access to all features", users: 1 },
  { name: "Manager", description: "Can manage teams and reports", users: 2 },
  { name: "Editor", description: "Can edit content and data", users: 2 },
  { name: "Viewer", description: "Read-only access", users: 1 },
];

function UserRow({ user }: { user: typeof users[0] }) {
  return (
    <div className="grid grid-cols-6 gap-4 items-center py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-3">
        <div className="avatar-rect">
          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <div className="font-semibold text-[#111827]">{user.name}</div>
          <div className="text-sm text-[#6B7280]">{user.email}</div>
        </div>
      </div>
      <div>
        <span className="badge badge-gray">{user.role}</span>
      </div>
      <div>
        <span
          className={`badge ${
            user.status === "Active" ? "badge-green" : "badge-yellow"
          }`}
        >
          {user.status}
        </span>
      </div>
      <div className="text-sm text-[#6B7280]">{user.lastActive}</div>
      <div className="text-sm text-[#6B7280]">{user.id}</div>
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Edit">
          <Edit size={16} className="text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Delete">
          <Trash2 size={16} className="text-red-500" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="More">
          <MoreVertical size={16} className="text-gray-600" />
        </button>
      </div>
    </div>
  );
}

export default function UsersPage() {
  const activeUsers = users.filter((u) => u.status === "Active").length;

  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="h1 mb-2">User & Role Management</h1>
            <p>Manage users, roles, and permissions</p>
          </div>
          <button className="btn-blue">
            <Plus size={16} />
            Add User
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Total Users</div>
          <div className="text-3xl font-extrabold text-[#111827]">{users.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Active Users</div>
          <div className="text-3xl font-extrabold text-green-600">{activeUsers}</div>
        </div>
        <div className="card">
          <div className="text-sm text-[#6B7280] mb-1">Roles</div>
          <div className="text-3xl font-extrabold text-blue-600">{roles.length}</div>
        </div>
      </div>

      {/* Roles */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold">Roles & Permissions</h2>
          <button className="btn-soft">
            <Shield size={16} />
            Manage Roles
          </button>
        </div>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {roles.map((role) => (
            <div key={role.name} className="p-4 border border-gray-200 rounded-xl">
              <div className="font-extrabold text-lg text-[#111827] mb-1">{role.name}</div>
              <div className="text-sm text-[#6B7280] mb-3">{role.description}</div>
              <div className="text-sm font-semibold text-blue-600">{role.users} users</div>
            </div>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="card">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h2 className="text-xl font-extrabold">All Users</h2>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative min-w-[240px]">
              <input
                type="text"
                placeholder="Search users..."
                className="input-search pl-11"
              />
              <Search className="search-icon" size={18} />
            </div>
            <select className="input-search min-w-[140px]">
              <option>All Roles</option>
              <option>Admin</option>
              <option>Manager</option>
              <option>Editor</option>
              <option>Viewer</option>
            </select>
          </div>
        </div>
        <div>
          <div className="grid grid-cols-6 gap-4 text-sm font-semibold text-[#6B7280] pb-3 border-b border-gray-200">
            <div>User</div>
            <div>Role</div>
            <div>Status</div>
            <div>Last Active</div>
            <div>User ID</div>
            <div>Actions</div>
          </div>
          {users.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </div>
      </div>
    </div>
  );
}
