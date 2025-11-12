import RevenueChart from "@/components/RevenueChart";
import RecentActivity from "@/components/RecentActivity";
import SealsNavigator from "@/components/SealsNavigator";
import { TrendingUp, Users, UserCheck, CreditCard, MoreVertical } from "lucide-react";

function StatCard({
  title, value, growth = "+20.1%", delta = "+2,123 today", icon: Icon, color = "blue"
}: { title:string; value:string; growth?:string; delta?:string; icon?: any; color?: string }) {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="card bg-white rounded-2xl shadow-xl p-6 w-full min-h-[170px] flex flex-col justify-between min-w-0">
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className={`p-2.5 rounded-xl ${colorClasses[color as keyof typeof colorClasses]}`}>
              <Icon size={20} />
            </div>
          )}
          <div className="text-sm font-semibold text-[#6B7280] uppercase tracking-wide">{title}</div>
        </div>
        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreVertical size={16} className="text-[#9CA3AF]" />
        </button>
      </div>

      <div className="mb-4 flex-1">
        <div className="text-4xl font-extrabold text-[#111827] mb-3">{value}</div>
        <div className="flex items-center gap-3 text-sm">
          <span className="badge badge-green flex items-center gap-1">
            <TrendingUp size={12} />
            {growth}
          </span>
          <span className="text-[#6B7280] font-medium">{delta}</span>
        </div>
      </div>

      <div className="mt-4">
        <div className="stat-footer">
          <span className="stat-cta">View Report</span>
          <span className="pill-arrow">→</span>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className="container-app mx-auto max-w-[1200px] py-8 px-8">
      <div className="page-header mb-8">
        <h1 className="h1">Dashboard</h1>
        <p className="text-white/90">Welcome back! Here's what's happening with your business today.</p>
      </div>

      {/* TOP: 2 columns (left stats grid, right chart) */}
      <div
        className="grid"
        style={{ gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr)", gap: "64px" }}
      >
        {/* Stats Grid: 2 rows x 2 columns */}
        <div className="dashboard-stats-grid" style={{ gap: "48px" }}>
          <StatCard 
            title="Total Leads" 
            value="12,832" 
            growth="+20.1%" 
            delta="+2,123 today"
            icon={TrendingUp}
            color="blue"
          />
          <StatCard 
            title="Active Leads" 
            value="12,832" 
            growth="+20.1%" 
            delta="+2,123 today"
            icon={UserCheck}
            color="green"
          />
          <StatCard 
            title="Subscriptions" 
            value="12,832" 
            growth="+20.1%" 
            delta="+2,123 today"
            icon={CreditCard}
            color="purple"
          />
          <StatCard 
            title="Clients" 
            value="12,832" 
            growth="+20.1%" 
            delta="+2,123 today"
            icon={Users}
            color="orange"
          />
        </div>

        {/* Revenue Chart - aligned to the right */}
        <div className="min-w-0">
          <div className="card p-6 rounded-2xl shadow-xl min-w-0 h-full">
            <RevenueChart />
          </div>
        </div>
      </div>

      {/* BOTTOM: 2 columns (Recent Activity, Seals Navigator) - matching top width ratio */}
      <div 
        className="grid"
        style={{ 
          gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr)",
          gap: "64px 48px",
          marginTop: "64px"
        }}
      >
        <div className="min-w-0">
          <div className="card bg-white rounded-2xl shadow-xl p-6 w-full min-h-[220px] min-w-0">
            <RecentActivity />
          </div>
        </div>
        <div className="min-w-0">
          <div className="card bg-white rounded-2xl shadow-xl p-6 w-full min-h-[240px] min-w-0">
            <SealsNavigator />
          </div>
        </div>
      </div>
    </div>
  );
}
