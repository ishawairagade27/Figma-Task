"use client";
import { useMemo } from "react";

/** Minimal Figma-style gauge: blue arc + soft fade, triangle needle, legends on right */
export default function SealsNavigator({ value = 63 }: { value?: number }) {
  const P = Math.max(0, Math.min(100, value));

  // Layout tuned to look like your Figma screenshot
  const W = 360, H = 220;
  const CX = 160, CY = 150;       // keep a bit left so legends fit on right
  const R  = 110;                 // arc radius
  const TH = 22;                  // arc thickness

  const d2r = (d:number)=> (d*Math.PI)/180;
  const START = d2r(-140);        // left end
  const END   = d2r( 140);        // right end

  // current angle for percent
  const ang = useMemo(()=> START + (END - START) * (P/100), [P]);

  const pt = (r:number, a:number)=>({ x: CX + r*Math.cos(a), y: CY + r*Math.sin(a) });

  // arc path helper (always clockwise)
  const arcPath = (r:number, a0:number, a1:number) => {
    let s=a0, e=a1; if (e < s) e += Math.PI*2;
    const large = (e - s) > Math.PI ? 1 : 0;
    const p0 = pt(r, s), p1 = pt(r, e);
    return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${large} 1 ${p1.x} ${p1.y}`;
  };

  // triangle needle (simple & bold)
  const v  = { x: Math.cos(ang), y: Math.sin(ang) };      // unit direction
  const pv = { x: -Math.sin(ang), y: Math.cos(ang) };     // perpendicular
  const tip = { x: CX + 70*v.x, y: CY + 70*v.y };         // tip point
  const baseW = 18;
  const left  = { x: CX + baseW*0.5*pv.x, y: CY + baseW*0.5*pv.y };
  const right = { x: CX - baseW*0.5*pv.x, y: CY - baseW*0.5*pv.y };

  return (
    <div className="h-full flex flex-col w-full">
      <div className="text-lg font-semibold mb-1">Seals Navigator</div>

      <div className="flex items-center">
        <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
          <defs>
            {/* blue → light-blue gradient for arc */}
            <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB"/>
              <stop offset="100%" stopColor="#93C5FD"/>
            </linearGradient>
            {/* soft right-side fade mask */}
            <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="white" stopOpacity="0"/>
              <stop offset="100%" stopColor="white" stopOpacity="1"/>
            </linearGradient>
            <mask id="fadeRight"><rect x="0" y="0" width={W} height={H} fill="url(#fade)"/></mask>
          </defs>

          {/* background arc (light gray) */}
          <path
            d={arcPath(R, START, END)}
            stroke="#E5E7EB"
            strokeWidth={TH}
            strokeLinecap="round"
            fill="none"
          />

          {/* foreground arc (blue) + soft fade on right */}
          <g mask="url(#fadeRight)">
            <path
              d={arcPath(R, START, ang)}
              stroke="url(#arc)"
              strokeWidth={TH}
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* triangle needle + hub */}
          <polygon points={`${left.x},${left.y} ${right.x},${right.y} ${tip.x},${tip.y}`} fill="#111827"/>
          <circle cx={CX} cy={CY} r="11" fill="#111827"/>
        </svg>

        {/* legends on the right (exact copy style) */}
        <div className="ml-6 space-y-3 text-[14px] leading-5">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full" style={{background:"#2563EB"}} />
            <span className="text-[#374151]">Online Store</span>
            <span className="text-[#6B7280] ml-2">60%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full" style={{background:"#E5E7EB"}} />
            <span className="text-[#374151]">Offline Store</span>
            <span className="text-[#6B7280] ml-2">40%</span>
          </div>
        </div>
      </div>

      {/* big percent & caption */}
      <div className="text-center mt-1">
        <div className="text-[28px] font-extrabold">{P}%</div>
        <div className="text-sm text-[#6B7280]">Sales percentage</div>
      </div>
    </div>
  );
}
