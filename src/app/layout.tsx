import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export const metadata = { title: "CRM" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="flex min-h-screen bg-white">
          {/* LEFT: Sidebar (fixed width) */}
          <aside className="w-[280px] shrink-0">
            <Sidebar />
          </aside>

          {/* RIGHT: Topbar + Page content */}
          <div className="flex-1 flex flex-col bg-white">
            <Topbar />
            <main className="flex-1 bg-white">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
