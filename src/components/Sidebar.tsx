"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import {
  LayoutDashboard,
  Users,
  BadgePercent,
  Folders,
  BarChart3,
  CreditCard,
  LineChart,
  LifeBuoy,
  ShieldCheck,
  Settings,
  UserCircle2,
} from "lucide-react";

const NAV = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Subscription Plans", href: "/subscription-plans", icon: BadgePercent },
  { label: "Leads", href: "/leads", icon: Folders },
  { label: "Reports & Analytic", href: "/reports", icon: BarChart3 },
  { label: "Billing & Payments", href: "/billing", icon: CreditCard },
  { label: "Revenue", href: "/revenue", icon: LineChart },
  { label: "Maintenance & Tickets", href: "/maintenance", icon: LifeBuoy },
  { label: "User & Role Management", href: "/users", icon: ShieldCheck },
  { label: "Setting", href: "/settings", icon: Settings },
  { label: "Profile", href: "/profile", icon: UserCircle2 },
];

export default function Sidebar() {
  const open = true;
  const pathname = usePathname();
  const isActive = useMemo(
    () => (href: string) =>
      href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"),
    [pathname]
  );

  return (
    <aside
      className="h-screen sticky top-0 flex-shrink-0"
      style={{
        width: open ? 268 : 76,
        transition: "width .25s ease",
        boxShadow: "6px 0 24px rgba(15, 35, 95, 0.18)",
      }}
    >
      <div
        className="h-full flex flex-col sidebar"
        style={{
          background: "linear-gradient(180deg, #8cc0ff 0%, #316bff 55%, #1e3a8a 100%)",
          color: "#ffffff",
          padding: "28px 22px",
        }}
      >
        {/* Brand + toggle */}
        <div className="flex items-start justify-between pb-10">
          <div className="flex items-start gap-3">
            {/* Compact logo to match Figma proportion */}
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-sm"
              style={{
                background: "linear-gradient(180deg,#BBD6FF 0%, #2F66FF 100%)",
              }}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6.5 12a5.5 5.5 0 1 1 11 0" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="1.6" fill="#fff"/>
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-[18px] font-semibold text-white">Zoho</div>
              <div className="text-[26px] font-extrabold text-white -mt-1">CRM</div>
            </div>
          </div>
          <div />
        </div>

        {/* Nav list */}
        <nav className="mt-0 pb-6 flex-1 overflow-y-auto scrollbar-hide">
          <ul className="space-y-1.5">
            {NAV.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    title={item.label}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "nav-link",
                      active ? "nav-link-active" : "nav-link-idle",
                      open ? "nav-link-expanded" : "nav-link-compact",
                    ].join(" ")}
                  >
                    <span className="nav-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    {open && <span className="nav-label">{item.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
