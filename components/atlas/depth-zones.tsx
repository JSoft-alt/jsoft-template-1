"use client"

import { useState } from "react"

import { Cite } from "@/components/atlas/cite"
import { cn } from "@/lib/utils"

const zones = [
  {
    id: "sunlight",
    label: "Sunlight zone",
    depth: "Surface to ~200 m",
    body: "Enough light for photosynthesis. Most familiar marine life and surface warming occur here.",
  },
  {
    id: "twilight",
    label: "Twilight zone",
    depth: "~200–1,000 m",
    body: "Light fades rapidly. Temperature drops; many animals migrate vertically each day.",
  },
  {
    id: "midnight",
    label: "Midnight zone",
    depth: "~1,000–4,000 m",
    body: "Nearly dark, cold, and high pressure. Food often arrives as sinking organic material.",
  },
  {
    id: "abyss",
    label: "Abyssal zone",
    depth: "~4,000–6,000 m",
    body: "Vast plains of deep seafloor with sparse life adapted to extreme pressure.",
  },
  {
    id: "trench",
    label: "Hadal zone",
    depth: "Below ~6,000 m",
    body: "Ocean trenches—Earth’s deepest marine habitats.",
  },
]

export function DepthZones() {
  const [active, setActive] = useState(0)
  const z = zones[active]!

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="relative overflow-hidden rounded-2xl border border-[#071009]/10">
        <div className="flex h-[420px] flex-col">
          {zones.map((zone, i) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                "flex flex-1 items-center justify-between border-b border-white/5 px-4 text-left transition-colors last:border-0",
                active === i ? "bg-[#ffe779]/50" : "bg-white/50 hover:bg-white/70"
              )}
              style={{
                backgroundImage: `linear-gradient(90deg, oklch(0.25 0.06 230 / ${0.15 + i * 0.08}), transparent)`,
              }}
              aria-pressed={active === i}
            >
              <span className="text-sm text-[#071009]/85">{zone.label}</span>
              <span className="font-mono text-[11px] text-[#071009]/40">
                {zone.depth}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-[11px] tracking-[0.16em] text-[#071009]/45 uppercase">
          Depth band
        </p>
        <h3 className="mt-2 text-2xl font-medium text-[#071009]">{z.label}</h3>
        <p className="mt-2 font-mono text-xs text-[#071009]/40">{z.depth}</p>
        <p className="mt-4 text-sm leading-relaxed text-[#071009]/60">{z.body}</p>
        <Cite ids={["noaa-ocean-coverage", "noaa-currents"]} />
      </div>
    </div>
  )
}
