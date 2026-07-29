"use client"

import { useState } from "react"

import { Cite } from "@/components/atlas/cite"
import { cn } from "@/lib/utils"

const nodes = [
  {
    id: "evaporation",
    label: "Evaporation",
    x: 50,
    y: 28,
    body: "Liquid water at the surface becomes water vapor and rises into the atmosphere—driven largely by solar energy.",
  },
  {
    id: "condensation",
    label: "Condensation",
    x: 78,
    y: 18,
    body: "Cooling vapor forms liquid droplets (or ice crystals), building clouds.",
  },
  {
    id: "precipitation",
    label: "Precipitation",
    x: 82,
    y: 42,
    body: "Water returns to the surface as rain, snow, sleet, or hail.",
  },
  {
    id: "infiltration",
    label: "Infiltration",
    x: 58,
    y: 72,
    body: "Some water soaks into soil and can recharge groundwater stores.",
  },
  {
    id: "runoff",
    label: "Runoff",
    x: 32,
    y: 68,
    body: "Water flows over land into streams, rivers, lakes, and eventually the ocean.",
  },
  {
    id: "storage",
    label: "Storage",
    x: 18,
    y: 42,
    body: "Oceans, ice, lakes, soil moisture, and aquifers hold water for different lengths of time.",
  },
] as const

export function CycleDiagram() {
  const [active, setActive] = useState<string>("evaporation")
  const current = nodes.find((n) => n.id === active) ?? nodes[0]

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#071009]/12 bg-[#102818] lg:col-span-3">
          {/* Abstract basin + sky */}
          <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-[#102818]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#3d6b45]/50 to-transparent" />
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M20 45 C35 30, 50 25, 65 32 C75 28, 85 22, 90 18"
              fill="none"
              stroke="oklch(0.75 0.08 210 / 0.45)"
              strokeWidth="0.6"
              strokeDasharray="2 1.5"
            />
            <path
              d="M88 20 C90 35, 85 50, 78 55"
              fill="none"
              stroke="oklch(0.7 0.08 220 / 0.4)"
              strokeWidth="0.6"
              strokeDasharray="2 1.5"
            />
            <path
              d="M75 58 C60 70, 45 75, 30 70"
              fill="none"
              stroke="oklch(0.65 0.08 200 / 0.4)"
              strokeWidth="0.6"
              strokeDasharray="2 1.5"
            />
            <path
              d="M28 65 C22 55, 18 48, 22 40"
              fill="none"
              stroke="oklch(0.7 0.07 230 / 0.35)"
              strokeWidth="0.6"
              strokeDasharray="2 1.5"
            />
          </svg>
          {nodes.map((n) => {
            const on = active === n.id
            return (
              <button
                key={n.id}
                type="button"
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                  on
                    ? "border-[#102818]/40 bg-[#ffe779]/80 text-[#071009]"
                    : "border-[#071009]/15 bg-white/70 text-[#071009]/70 hover:border-[#071009]/30"
                )}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                onMouseEnter={() => setActive(n.id)}
                onFocus={() => setActive(n.id)}
                aria-pressed={on}
              >
                {n.label}
              </button>
            )
          })}
        </div>
        <div className="flex flex-col justify-center lg:col-span-2">
          <p className="text-[11px] tracking-[0.16em] text-[#071009]/45 uppercase">
            Selected process
          </p>
          <h3 className="mt-2 text-2xl font-medium text-[#071009]">{current.label}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#071009]/60">{current.body}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {nodes.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => setActive(n.id)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs",
                    active === n.id
                      ? "capsule-tab-active text-[#071009]"
                      : "border border-[#071009]/12 text-[#071009]/55"
                  )}
                >
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Cite ids={["usgs-water-cycle", "nasa-water-cycle"]} />
    </div>
  )
}

const DROP_JOURNEY = [
  {
    t: "Ocean surface",
    d: "Sunlight warms the sea. Molecules gain energy and leave as vapor.",
  },
  {
    t: "Atmosphere",
    d: "Vapor rises, cools, and gathers into clouds with other droplets.",
  },
  {
    t: "Landfall",
    d: "Precipitation falls on hills, cities, forests, or ice.",
  },
  {
    t: "Paths split",
    d: "Some runs off to rivers; some soaks in; some freezes or is used by plants.",
  },
  {
    t: "Return",
    d: "Rivers and groundwater eventually return water toward the ocean—often over long timescales.",
  },
]

export function DropJourney() {
  const [i, setI] = useState(0)
  return (
    <div>
      <p className="mb-6 text-sm text-[#071009]/55">
        A simplified journey of one water molecule through the cycle. Real paths
        vary widely in time and place.
      </p>
      <div className="flex flex-wrap gap-2">
        {DROP_JOURNEY.map((step, idx) => (
          <button
            key={step.t}
            type="button"
            onClick={() => setI(idx)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs",
              i === idx
                ? "capsule-tab-active text-[#071009]"
                : "border border-[#071009]/12 text-[#071009]/55"
            )}
          >
            {idx + 1}. {step.t}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-[#071009]/08 bg-white/40 p-6">
        <p className="text-xs text-[#071009]/35">
          Step {i + 1} of {DROP_JOURNEY.length}
        </p>
        <h3 className="mt-2 text-xl font-medium text-[#071009]">
          {DROP_JOURNEY[i]!.t}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#071009]/60">
          {DROP_JOURNEY[i]!.d}
        </p>
      </div>
      <Cite ids={["usgs-water-cycle"]} />
    </div>
  )
}
