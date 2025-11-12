export default function RecentActivity() {
    const rows = [
      {
        id: "#74568320",
        name: "Joseph Arimathea",
        email: "joseph.arimathea@gmail.com",
        status: "Member",
        retained: "5 min ago",
        amount: "$10,000",
        avatar: "https://i.pravatar.cc/80?img=12",
      },
      {
        id: "#75685101",
        name: "Joseph Arimathea",
        email: "joseph.arimathea@gmail.com",
        status: "Signed Up",
        retained: "10 min ago",
        amount: "$5,000",
        avatar: "https://i.pravatar.cc/80?img=36",
      },
      {
        id: "#75685102",
        name: "Joseph Arimathea",
        email: "joseph.arimathea@gmail.com",
        status: "Signed Up",
        retained: "10 min ago",
        amount: "$5,000",
        avatar: "https://i.pravatar.cc/80?img=14",
      },
      {
        id: "#75685103",
        name: "Joseph Arimathea",
        email: "joseph.arimathea@gmail.com",
        status: "Signed Up",
        retained: "10 min ago",
        amount: "$5,000",
        avatar: "https://i.pravatar.cc/80?img=28",
      },
    ];
  
    return (
      <div className="h-full flex flex-col w-full">
        {/* header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[22px] leading-6 font-extrabold">Recent Activity</h3>
          <button className="btn-icon" aria-label="Filter">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M7 12h10M10 18h4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
  
        {/* table head */}
        <div className="grid ra-grid text-[13px] font-semibold text-[#6B7280] mb-3 px-1">
          <div>Customer</div>
          <div>Status</div>
          <div>Customer ID</div>
          <div>Retained</div>
          <div className="text-right">Amount</div>
        </div>
  
        {/* rows */}
        <div className="divide-y divide-gray-100 flex-1">
          {rows.map((r, i) => (
            <div
              key={`${r.id}-${i}`}
              className="grid ra-grid items-center py-4 hover:bg-gray-50/60 transition"
            >
              {/* customer cell */}
              <div className="flex items-center gap-4 min-w-0">
                <div className="avatar-rect">
                  <img src={r.avatar} alt={r.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="text-[15px] font-semibold text-[#111827] truncate">{r.name}</div>
                  <div className="text-[12px] text-[#6B7280] truncate">{r.email}</div>
                </div>
              </div>
  
              {/* status pill */}
              <div>
                <span
                  className="inline-block px-3 py-1 rounded-full text-[12px] font-semibold"
                  style={
                    r.status === "Member"
                      ? { background: "#FDE68A", color: "#92400E" }
                      : { background: "#BBF7D0", color: "#166534" }
                  }
                >
                  {r.status}
                </span>
              </div>
  
              <div className="text-[14px] text-[#374151]">{r.id}</div>
              <div className="text-[14px] text-[#374151]">{r.retained}</div>
              <div className="text-right text-[15px] font-semibold text-[#111827]">{r.amount}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  