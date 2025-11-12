"use client";
import { useMemo } from "react";

export default function ProgressMeter() {
  // deterministic, no random/date
  const percentage = 63;

  // helpers (round to 2 decimals to avoid SSR/CSR mismatch)
  const fmt = (n: number) => Number(n.toFixed(2));
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const progress = (percentage / 100) * circumference;

  // ticks computed deterministically & rounded
  const ticks = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * 2 * Math.PI;
      const rOuter = 64, rInner = 58;
      const x1 = fmt(80 + rInner * Math.cos(angle));
      const y1 = fmt(80 + rInner * Math.sin(angle));
      const x2 = fmt(80 + rOuter * Math.cos(angle));
      const y2 = fmt(80 + rOuter * Math.sin(angle));
      return (
        <line
          key={i}
          x1={x1} y1={y1}
          x2={x2} y2={y2}
          stroke="#E5E7EB"
          strokeWidth={2}
        />
      );
    });
  }, []);

  return (
    <div className="card flex flex-col items-center">
      <h2 className="text-base font-semibold mb-3">Seals Navigator</h2>

      {/* -rotate-90 is OK; values are rounded so SSR/CSR strings match */}
      <svg width="160" height="160" className="-rotate-90">
        {ticks}
        {/* background ring */}
        <circle cx={80} cy={80} r={radius} fill="none" stroke="#E5E7EB" strokeWidth={12} />
        {/* progress ring */}
        <circle
          cx={80} cy={80} r={radius} fill="none"
          stroke="#2563EB" strokeWidth={12} strokeLinecap="round"
          strokeDasharray={`${fmt(progress)} ${fmt(circumference)}`}
        />
      </svg>

      <div className="text-3xl font-extrabold -mt-10 mb-1">{percentage}%</div>
      <div className="muted text-sm">Online Sales</div>
    </div>
  );
}
