type ClientData = {
    id: string;
    title: string;
    time: string;
    person: string;
    number: string;
    email: string;
    city: string;
    pin: string;
    bill: string;
    status: "New" | "In Process";
  };
  
  export default function ClientCard({ data }: { data: ClientData }) {
    const isNew = data.status === "New";
  
    return (
      <div className="card p-6 h-full flex flex-col">
        {/* header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#E8F0FF] flex items-center justify-center flex-shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="3.5" stroke="#2563EB" strokeWidth="1.8" />
                <path d="M5 19.5c1.8-3 4.1-4.5 7-4.5s5.2 1.5 7 4.5" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="font-semibold text-[18px] text-[#111827]">{data.title}</div>
              <div className="text-[12px] text-[#6B7280]">{data.time}</div>
            </div>
          </div>
          <button className="text-[#9CA3AF] flex-shrink-0" aria-label="More">⋮</button>
        </div>
  
        <div className="card-divider my-4" />
  
        {/* body */}
        <div className="space-y-3 px-3 flex-1">
          <Row label="Name" value={data.person} />
          <Row label="Number" value={data.number} />
          <Row label="Email" value={data.email} />
          <Row label="City" value={data.city} />
          <Row label="Pin Code" value={data.pin} />
          <Row label="Monthly Electrical Bill" value={data.bill} />
        </div>
  
        {/* footer */}
        <div className="mt-6 flex">
          <span
            className={`ml-auto status-badge ${isNew ? "status-new" : "status-process"}`}
          >
            {data.status}
          </span>
        </div>
      </div>
    );
  }
  
  function Row({ label, value }: { label: string; value: string }) {
    return (
      <div className="flex flex-col">
        <div className="field-label">{label}</div>
        <div className="field-value">{value}</div>
      </div>
    );
  }
  