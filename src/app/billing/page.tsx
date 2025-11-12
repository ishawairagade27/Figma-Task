"use client";
import { Download, Eye, CreditCard, Calendar } from "lucide-react";

const invoices = [
  {
    id: "INV-2024-001",
    date: "2024-01-15",
    amount: "$79.00",
    status: "Paid",
    plan: "Professional",
    dueDate: "2024-02-15",
  },
  {
    id: "INV-2024-002",
    date: "2024-02-15",
    amount: "$79.00",
    status: "Paid",
    plan: "Professional",
    dueDate: "2024-03-15",
  },
  {
    id: "INV-2024-003",
    date: "2024-03-15",
    amount: "$79.00",
    status: "Pending",
    plan: "Professional",
    dueDate: "2024-04-15",
  },
  {
    id: "INV-2024-004",
    date: "2024-04-15",
    amount: "$79.00",
    status: "Overdue",
    plan: "Professional",
    dueDate: "2024-05-15",
  },
];

const paymentMethods = [
  {
    type: "Visa",
    last4: "4242",
    expiry: "12/25",
    isDefault: true,
  },
  {
    type: "Mastercard",
    last4: "8888",
    expiry: "08/24",
    isDefault: false,
  },
];

function InvoiceRow({ invoice }: { invoice: typeof invoices[0] }) {
  const statusColors = {
    Paid: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Overdue: "bg-red-100 text-red-700",
  };

  return (
    <div className="grid grid-cols-6 gap-4 items-center py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <div className="font-semibold text-[#111827]">{invoice.id}</div>
      <div className="text-[#6B7280]">{invoice.date}</div>
      <div className="font-semibold text-[#111827]">{invoice.amount}</div>
      <div>
        <span className={`badge ${statusColors[invoice.status as keyof typeof statusColors]}`}>
          {invoice.status}
        </span>
      </div>
      <div className="text-[#6B7280]">{invoice.plan}</div>
      <div className="flex items-center gap-2">
        <button className="btn-soft text-sm">
          <Eye size={14} />
          View
        </button>
        <button className="btn-soft text-sm">
          <Download size={14} />
        </button>
      </div>
    </div>
  );
}

export default function BillingPage() {
  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <div>
          <h1 className="h1 mb-2">Billing & Payments</h1>
          <p>Manage your subscriptions and payment methods</p>
        </div>
      </div>

      {/* Current Plan */}
      <div className="card">
        <h2 className="text-xl font-extrabold mb-4">Current Subscription</h2>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-extrabold text-[#111827] mb-1">Professional Plan</div>
            <div className="text-[#6B7280]">$79.00/month • Next billing: April 15, 2024</div>
          </div>
          <button className="btn-blue">Change Plan</button>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold">Payment Methods</h2>
          <button className="btn-blue">
            <CreditCard size={16} />
            Add Payment Method
          </button>
        </div>
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <div
              key={method.last4}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-xs">
                  {method.type === "Visa" ? "VISA" : "MC"}
                </div>
                <div>
                  <div className="font-semibold text-[#111827]">
                    •••• •••• •••• {method.last4}
                  </div>
                  <div className="text-sm text-[#6B7280]">Expires {method.expiry}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {method.isDefault && (
                  <span className="badge badge-green">Default</span>
                )}
                <button className="text-blue-500 font-semibold text-sm hover:underline">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Billing History */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold">Billing History</h2>
          <button className="btn-soft">
            <Calendar size={16} />
            Filter
          </button>
        </div>
        <div>
          <div className="grid grid-cols-6 gap-4 text-sm font-semibold text-[#6B7280] pb-3 border-b border-gray-200">
            <div>Invoice ID</div>
            <div>Date</div>
            <div>Amount</div>
            <div>Status</div>
            <div>Plan</div>
            <div>Actions</div>
          </div>
          {invoices.map((invoice) => (
            <InvoiceRow key={invoice.id} invoice={invoice} />
          ))}
        </div>
      </div>
    </div>
  );
}
