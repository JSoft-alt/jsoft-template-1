"use client"

import { Cite } from "@/components/atlas/cite"

export function AquiferDiagram() {
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-teal-200/10 bg-[#08141a]">
        <svg viewBox="0 0 400 220" className="h-auto w-full" role="img" aria-label="Simplified aquifer cross-section">
          <rect x="0" y="0" width="400" height="50" fill="oklch(0.35 0.04 140 / 0.35)" />
          <text x="12" y="28" className="fill-white/50 text-[11px]">
            Soil & plant roots
          </text>
          <rect x="0" y="50" width="400" height="55" fill="oklch(0.4 0.03 80 / 0.25)" />
          <text x="12" y="82" className="fill-white/50 text-[11px]">
            Unsaturated zone
          </text>
          <rect x="0" y="105" width="400" height="70" fill="oklch(0.45 0.08 220 / 0.35)" />
          <text x="12" y="145" className="fill-[#102818]/70 text-[11px]">
            Saturated aquifer (pore spaces filled)
          </text>
          <rect x="0" y="175" width="400" height="45" fill="oklch(0.25 0.02 250 / 0.5)" />
          <text x="12" y="202" className="fill-white/40 text-[11px]">
            Confining layer / bedrock (simplified)
          </text>
          <line
            x1="0"
            y1="105"
            x2="400"
            y2="105"
            stroke="oklch(0.8 0.08 210 / 0.5)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <text x="280" y="100" className="fill-[#102818]/60 text-[10px]">
            Water table
          </text>
        </svg>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[#071009]/55">
        Groundwater fills spaces in soil and rock. An aquifer can store and move
        usable amounts of that water. The dashed line marks a simplified water
        table—the top of the saturated zone.
      </p>
      <Cite ids={["usgs-groundwater"]} />
    </div>
  )
}

export function MoleculeDiagram() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#071009]/08 bg-[#08141c] p-8">
      <svg viewBox="0 0 200 120" className="h-28 w-auto" aria-hidden="true">
        <circle cx="100" cy="70" r="28" fill="oklch(0.55 0.12 25 / 0.85)" />
        <text x="100" y="75" textAnchor="middle" className="fill-white text-[14px] font-medium">
          O
        </text>
        <circle cx="55" cy="40" r="16" fill="oklch(0.85 0.02 250)" />
        <text x="55" y="45" textAnchor="middle" className="fill-zinc-900 text-[12px] font-medium">
          H
        </text>
        <circle cx="145" cy="40" r="16" fill="oklch(0.85 0.02 250)" />
        <text x="145" y="45" textAnchor="middle" className="fill-zinc-900 text-[12px] font-medium">
          H
        </text>
        <line x1="78" y1="55" x2="65" y2="48" stroke="white" strokeWidth="2" opacity="0.5" />
        <line x1="122" y1="55" x2="135" y2="48" stroke="white" strokeWidth="2" opacity="0.5" />
      </svg>
      <p className="max-w-sm text-center text-sm text-[#071009]/55">
        Water (H₂O) has a bent molecular shape. The oxygen side carries a slight
        negative charge and the hydrogen side a slight positive charge, which
        supports hydrogen bonding and many of water’s unusual properties.
      </p>
    </div>
  )
}
