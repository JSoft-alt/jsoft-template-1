"use client"

import { useState, type KeyboardEvent } from "react"
import { createPortal } from "react-dom"

import { Cite } from "@/components/atlas/cite"
import { cn } from "@/lib/utils"

type Tip = { x: number; y: number; lines: string[] }

function clamp(x: number, y: number) {
  const pad = 10
  const w = 200
  const h = 90
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200
  const vh = typeof window !== "undefined" ? window.innerHeight : 800
  return {
    left: Math.min(Math.max(pad, x + 12), vw - w - pad),
    top: Math.min(Math.max(pad, y - h - 8), vh - h - pad),
  }
}

function TipPortal({ tip }: { tip: Tip | null }) {
  if (!tip || typeof document === "undefined") return null
  const pos = clamp(tip.x, tip.y)
  return createPortal(
    <div
      role="tooltip"
      className="pointer-events-none fixed z-[200] max-w-[14rem] rounded-lg border border-cyan-200/20 bg-[#0c1a28] px-3 py-2 text-xs text-white shadow-2xl"
      style={{ left: pos.left, top: pos.top }}
    >
      {tip.lines.map((l) => (
        <p key={l} className="leading-snug text-white/85">
          {l}
        </p>
      ))}
    </div>,
    document.body
  )
}

/** Approximate distribution of Earth's water (USGS Water Science School). */
const WATER_SHARE = [
  { label: "Oceans", pct: 96.5, note: "Saline ocean water" },
  { label: "Other saline", pct: 0.9, note: "Saline lakes & groundwater (approx.)" },
  { label: "Freshwater", pct: 2.5, note: "All freshwater combined" },
]

/**
 * Global mean sea level change (illustrative demo series derived from
 * the public NASA sea-level vital signs narrative of multi-decade rise).
 * Values are rounded educational samples for interaction design—not a
 * substitute for official downloadable datasets.
 */
const SEA_LEVEL_DEMO = [
  { year: "1995", mm: 0 },
  { year: "2000", mm: 12 },
  { year: "2005", mm: 25 },
  { year: "2010", mm: 38 },
  { year: "2015", mm: 55 },
  { year: "2020", mm: 72 },
  { year: "2024", mm: 90 },
]

export function WaterShareChart() {
  const [tip, setTip] = useState<Tip | null>(null)
  const max = Math.max(...WATER_SHARE.map((d) => d.pct))

  return (
    <div>
      <p className="mb-4 text-xs tracking-[0.14em] text-white/40 uppercase">
        Where Earth’s water is · educational bars
      </p>
      <div className="space-y-3">
        {WATER_SHARE.map((d) => (
          <button
            key={d.label}
            type="button"
            className="flex w-full items-center gap-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
            onPointerEnter={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTip({
                x: r.right,
                y: r.top,
                lines: [
                  d.label,
                  `About ${d.pct}% of Earth’s water`,
                  d.note,
                  "Source: USGS",
                ],
              })
            }}
            onPointerLeave={() => setTip(null)}
            onFocus={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTip({
                x: r.right,
                y: r.top,
                lines: [
                  d.label,
                  `About ${d.pct}% of Earth’s water`,
                  d.note,
                  "Source: USGS",
                ],
              })
            }}
            onBlur={() => setTip(null)}
            aria-label={`${d.label}: about ${d.pct} percent`}
          >
            <span className="w-24 shrink-0 text-sm text-white/70">{d.label}</span>
            <span className="h-3 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-cyan-500/80 to-teal-300/70"
                style={{ width: `${(d.pct / max) * 100}%` }}
              />
            </span>
            <span className="w-12 text-right font-mono text-xs text-cyan-100/70">
              {d.pct}%
            </span>
          </button>
        ))}
      </div>
      <TipPortal tip={tip} />
      <div className="mt-4 overflow-x-auto rounded-lg border border-white/[0.07]">
        <table className="w-full text-left text-xs text-white/60">
          <caption className="border-b border-white/[0.06] px-3 py-2 text-left text-[10px] tracking-wide text-white/35 uppercase">
            Accessible summary · USGS water inventory
          </caption>
          <thead>
            <tr className="text-white/40">
              <th className="px-3 py-2 font-medium">Store</th>
              <th className="px-3 py-2 font-medium">Approx. share</th>
            </tr>
          </thead>
          <tbody>
            {WATER_SHARE.map((d) => (
              <tr key={d.label} className="border-t border-white/[0.04]">
                <td className="px-3 py-2">{d.label}</td>
                <td className="px-3 py-2">{d.pct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Cite ids={["usgs-how-much"]} />
    </div>
  )
}

export function SeaLevelChart() {
  const [tip, setTip] = useState<Tip | null>(null)
  const w = 360
  const h = 160
  const max = Math.max(...SEA_LEVEL_DEMO.map((d) => d.mm))
  const pts = SEA_LEVEL_DEMO.map((d, i) => ({
    ...d,
    x: (i / (SEA_LEVEL_DEMO.length - 1)) * w,
    y: h - (d.mm / max) * (h - 28) - 14,
  }))
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")

  return (
    <div>
      <p className="mb-2 text-xs tracking-[0.14em] text-white/40 uppercase">
        Global mean sea level change · educational demo series
      </p>
      <p className="mb-4 text-sm text-white/45">
        Interactive sample points for interface learning. For operational
        analysis, use NASA’s sea-level vital signs data products.
      </p>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Demo sea level change chart"
      >
        <path d={path} fill="none" stroke="oklch(0.78 0.1 210)" strokeWidth="2" />
        {pts.map((p) => (
          <circle
            key={p.year}
            cx={p.x}
            cy={p.y}
            r={7}
            fill="oklch(0.78 0.1 210)"
            tabIndex={0}
            role="button"
            className="cursor-pointer outline-none focus-visible:stroke-2 focus-visible:stroke-white"
            aria-label={`${p.year}: about ${p.mm} millimeters relative change (demo series)`}
            onPointerEnter={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTip({
                x: r.left + r.width / 2,
                y: r.top,
                lines: [
                  `Year ${p.year}`,
                  `Relative change ≈ ${p.mm} mm`,
                  "Educational demo series",
                  "See NASA sea level vital signs",
                ],
              })
            }}
            onPointerLeave={() => setTip(null)}
            onFocus={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTip({
                x: r.left + r.width / 2,
                y: r.top,
                lines: [
                  `Year ${p.year}`,
                  `Relative change ≈ ${p.mm} mm`,
                  "Educational demo series",
                ],
              })
            }}
            onBlur={() => setTip(null)}
            onKeyDown={(e: KeyboardEvent) => {
              if (e.key === "Escape") setTip(null)
            }}
          />
        ))}
      </svg>
      <TipPortal tip={tip} />
      <div className="mt-4 overflow-x-auto rounded-lg border border-white/[0.07]">
        <table className="w-full text-left text-xs text-white/60">
          <caption className="border-b border-white/[0.06] px-3 py-2 text-left text-[10px] tracking-wide text-white/35 uppercase">
            Accessible summary · demo series for interaction design
          </caption>
          <thead>
            <tr className="text-white/40">
              <th className="px-3 py-2 font-medium">Year</th>
              <th className="px-3 py-2 font-medium">Relative change (mm)</th>
            </tr>
          </thead>
          <tbody>
            {SEA_LEVEL_DEMO.map((d) => (
              <tr key={d.year} className="border-t border-white/[0.04]">
                <td className="px-3 py-2">{d.year}</td>
                <td className="px-3 py-2">{d.mm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Cite ids={["nasa-sea-level"]} />
    </div>
  )
}

export function SalinityNote() {
  return (
    <div className={cn("rounded-xl border border-white/[0.08] bg-white/[0.02] p-5")}>
      <p className="text-sm text-white/70">
        Open-ocean salinity is commonly near 35 parts per thousand—about 35 grams
        of dissolved salt per kilogram of seawater—though values vary by region
        and depth.
      </p>
      <Cite ids={["noaa-salinity"]} />
    </div>
  )
}
