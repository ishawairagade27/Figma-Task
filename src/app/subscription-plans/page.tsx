"use client";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "$29",
    period: "/month",
    description: "Perfect for small businesses",
    features: [
      "Up to 100 clients",
      "Basic reporting",
      "Email support",
      "5GB storage",
      "Mobile app access",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "Best for growing teams",
    features: [
      "Up to 500 clients",
      "Advanced reporting",
      "Priority support",
      "50GB storage",
      "Mobile app access",
      "API access",
      "Custom integrations",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    description: "For large organizations",
    features: [
      "Unlimited clients",
      "Custom reporting",
      "24/7 dedicated support",
      "Unlimited storage",
      "Mobile app access",
      "API access",
      "Custom integrations",
      "Advanced security",
      "White-label options",
    ],
    popular: false,
  },
];

function PlanCard({ plan }: { plan: typeof plans[0] }) {
  return (
    <div
      className={`card relative overflow-visible ${plan.popular ? "ring-2 ring-blue-500 shadow-xl scale-105" : ""}`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-1.5 rounded-full text-xs font-bold shadow-lg">
            Most Popular
          </span>
        </div>
      )}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-extrabold text-[#111827] mb-3">{plan.name}</h3>
        <div className="flex items-baseline justify-center gap-1 mb-3">
          <span className="text-5xl font-extrabold bg-gradient-to-r from-[#111827] to-[#374151] bg-clip-text text-transparent">{plan.price}</span>
          <span className="text-[#6B7280] text-lg">{plan.period}</span>
        </div>
        <p className="text-sm text-[#6B7280] font-medium">{plan.description}</p>
      </div>

      <div className="space-y-3 mb-6">
        {plan.features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <Check size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-[#374151]">{feature}</span>
          </div>
        ))}
      </div>

      <button
        className={`w-full py-3.5 rounded-xl font-bold transition-all ${
          plan.popular
            ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md"
        }`}
      >
        {plan.popular ? "Get Started" : "Choose Plan"}
      </button>
    </div>
  );
}

export default function SubscriptionPlansPage() {
  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header text-center">
        <h1 className="h1 mb-3">Subscription Plans</h1>
        <p className="max-w-2xl mx-auto text-lg">
          Choose the perfect plan for your business needs. All plans include a 14-day free trial.
        </p>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-[#6B7280]">
          Need a custom plan? <a href="#" className="text-blue-500 font-semibold hover:underline">Contact Sales</a>
        </p>
      </div>
    </div>
  );
}
