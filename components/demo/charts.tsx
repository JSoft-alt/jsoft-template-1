"use client"

import { useCallback, useState, type KeyboardEvent } from "react"
import { createPortal } from "react-dom"

import { cn } from "@/lib/utils"

type Point = { label: string; value: number; compare?: number }

type Tip = {
  x: number
  y: number
  label: string
  value: string
  extra?: string
}

function clampTip(x: number, y: number, w = 180, h = 72) {
  const pad = 8
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200
  const vh = typeof window !== "undefined" ? window.innerHeight : 800
  return {
    left: Math.min(Math.max(pad, x + 12), vw - w - pad),
    top: Math.min(Math.max(pad, y - h - 8), vh - h - pad),
  }
}

function ChartTooltip({ tip }: { tip: Tip | null }) {
  if (!tip || typeof document === "undefined") return null
  const pos = clampTip(tip.x, tip.y)
  return createPortal(
    <div
      role="tooltip"
      className="pointer-events-none fixed z-[200] min-w-[9rem] rounded-lg border border-white/15 bg-[#121a2e] px-3 py-2 text-xs text-white shadow-2xl"
      style={{ left: pos.left, top: pos.top }}
    >
      <p className="font-medium text-white/90">{tip.label}</p>
      <p className="mt-0.5 text-cyan-100/90">{tip.value}</p>
      {tip.extra ? (
        <p className="mt-0.5 text-white/45">{tip.extra}</p>
      ) : null}
      <p className="mt-1 text-[10px] text-white/30">Demo data</p>
    </div>,
    document.body
  )
}

function DataTable({
  caption,
  rows,
  columns,
}: {
  caption: string
  columns: string[]
  rows: string[][]
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-white/[0.07]">
      <table className="w-full min-w-[240px] text-left text-xs">
        <caption className="border-b border-white/[0.06] px-3 py-2 text-left text-[10px] uppercase tracking-[0.12em] text-white/35">
          {caption} · accessible summary · Demo data
        </caption>
        <thead className="text-white/45">
          <tr>
            {columns.map((c) => (
              <th key={c} className="px-3 py-2 font-medium">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-white/70">
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-white/[0.04]">
              {r.map((cell, j) => (
                <td key={j} className="px-3 py-1.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const LINE_POINTS: Point[] = [
  { label: "Mon", value: 12, compare: 10 },
  { label: "Tue", value: 18, compare: 14 },
  { label: "Wed", value: 14, compare: 15 },
  { label: "Thu", value: 22, compare: 16 },
  { label: "Fri", value: 19, compare: 18 },
  { label: "Sat", value: 28, compare: 20 },
  { label: "Sun", value: 24, compare: 21 },
  { label: "Mon+", value: 32, compare: 22 },
  { label: "Tue+", value: 30, compare: 24 },
  { label: "Wed+", value: 36, compare: 25 },
]

export function DemoLineChart({ className }: { className?: string }) {
  const [tip, setTip] = useState<Tip | null>(null)
  const w = 320
  const h = 140
  const max = Math.max(...LINE_POINTS.map((p) => p.value))
  const coords = LINE_POINTS.map((p, i) => ({
    ...p,
    x: (i / (LINE_POINTS.length - 1)) * w,
    y: h - (p.value / max) * (h - 24) - 12,
  }))
  const path = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ")

  const show = useCallback((c: (typeof coords)[0], el: Element) => {
    const r = el.getBoundingClientRect()
    setTip({
      x: r.left + r.width / 2,
      y: r.top,
      label: c.label,
      value: `Value ${c.value}`,
      extra:
        c.compare != null
          ? `Prior ${c.compare} · Δ ${c.value - c.compare}`
          : undefined,
    })
  }, [])

  return (
    <div className={cn("relative", className)}>
      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white/35">
        Line chart · Demo data
      </p>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Demo line chart of sample values by day"
      >
        <path
          d={path}
          fill="none"
          stroke="oklch(0.78 0.12 210)"
          strokeWidth="2"
        />
        {coords.map((c) => (
          <circle
            key={c.label}
            cx={c.x}
            cy={c.y}
            r="6"
            fill="oklch(0.78 0.12 210)"
            className="cursor-pointer outline-none focus-visible:stroke-white focus-visible:stroke-2"
            tabIndex={0}
            role="button"
            aria-label={`${c.label}: ${c.value}${c.compare != null ? `, prior ${c.compare}` : ""}`}
            onPointerEnter={(e) => show(c, e.currentTarget)}
            onPointerMove={(e) => show(c, e.currentTarget)}
            onPointerLeave={() => setTip(null)}
            onFocus={(e) => show(c, e.currentTarget)}
            onBlur={() => setTip(null)}
            onKeyDown={(e: KeyboardEvent) => {
              if (e.key === "Escape") setTip(null)
            }}
          />
        ))}
      </svg>
      <ChartTooltip tip={tip} />
      <DataTable
        caption="Line series"
        columns={["Day", "Value", "Prior", "Delta"]}
        rows={LINE_POINTS.map((p) => [
          p.label,
          String(p.value),
          String(p.compare ?? "—"),
          p.compare != null ? String(p.value - p.compare) : "—",
        ])}
      />
    </div>
  )
}

const BAR_DATA = [
  { label: "A", value: 40 },
  { label: "B", value: 65 },
  { label: "C", value: 45 },
  { label: "D", value: 80 },
  { label: "E", value: 55 },
  { label: "F", value: 70 },
]

export function DemoBarChart({ className }: { className?: string }) {
  const [tip, setTip] = useState<Tip | null>(null)
  const max = Math.max(...BAR_DATA.map((b) => b.value))

  return (
    <div className={cn("relative", className)}>
      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white/35">
        Bar chart · Demo data
      </p>
      <div className="flex h-32 items-end gap-2" role="list">
        {BAR_DATA.map((b) => (
          <button
            key={b.label}
            type="button"
            role="listitem"
            className="group relative flex flex-1 flex-col items-center justify-end outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50"
            style={{ height: "100%" }}
            aria-label={`${b.label}: ${b.value}`}
            onPointerEnter={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTip({
                x: r.left + r.width / 2,
                y: r.top,
                label: `Segment ${b.label}`,
                value: `Value ${b.value}`,
              })
            }}
            onPointerLeave={() => setTip(null)}
            onFocus={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTip({
                x: r.left + r.width / 2,
                y: r.top,
                label: `Segment ${b.label}`,
                value: `Value ${b.value}`,
              })
            }}
            onBlur={() => setTip(null)}
          >
            <div
              className="w-full rounded-t-sm bg-gradient-to-t from-indigo-500/50 to-cyan-300/80 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              style={{ height: `${(b.value / max) * 100}%`, opacity: 0.85 }}
            />
            <span className="mt-1 text-[10px] text-white/40">{b.label}</span>
          </button>
        ))}
      </div>
      <ChartTooltip tip={tip} />
      <DataTable
        caption="Bar series"
        columns={["Segment", "Value"]}
        rows={BAR_DATA.map((b) => [b.label, String(b.value)])}
      />
    </div>
  )
}

const AREA_POINTS: Point[] = [
  { label: "W1", value: 20 },
  { label: "W2", value: 40 },
  { label: "W3", value: 30 },
  { label: "W4", value: 60 },
  { label: "W5", value: 50 },
  { label: "W6", value: 70 },
  { label: "W7", value: 55 },
  { label: "W8", value: 75 },
  { label: "W9", value: 65 },
]

export function DemoAreaChart({ className }: { className?: string }) {
  const [tip, setTip] = useState<Tip | null>(null)
  const w = 320
  const h = 120
  const max = Math.max(...AREA_POINTS.map((p) => p.value))
  const coords = AREA_POINTS.map((p, i) => ({
    ...p,
    x: (i / (AREA_POINTS.length - 1)) * w,
    y: h - (p.value / max) * (h - 20) - 10,
  }))
  const line = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ")
  const area = `${line} L ${w} ${h} L 0 ${h} Z`

  return (
    <div className={cn("relative", className)}>
      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white/35">
        Area chart · Demo data
      </p>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Demo area chart"
      >
        <defs>
          <linearGradient id="areaFillInteractive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.7 0.12 270)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="oklch(0.7 0.12 270)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#areaFillInteractive)" />
        <path
          d={line}
          fill="none"
          stroke="oklch(0.75 0.1 270)"
          strokeWidth="2"
        />
        {coords.map((c) => (
          <circle
            key={c.label}
            cx={c.x}
            cy={c.y}
            r="7"
            fill="transparent"
            stroke="oklch(0.75 0.1 270)"
            strokeWidth="0"
            className="cursor-pointer fill-violet-300/0 hover:fill-violet-300/40 focus:fill-violet-300/50 focus:outline-none focus-visible:stroke-2"
            tabIndex={0}
            role="button"
            aria-label={`${c.label}: ${c.value}`}
            onPointerEnter={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTip({
                x: r.left + r.width / 2,
                y: r.top,
                label: c.label,
                value: `Value ${c.value}`,
              })
            }}
            onPointerLeave={() => setTip(null)}
            onFocus={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTip({
                x: r.left + r.width / 2,
                y: r.top,
                label: c.label,
                value: `Value ${c.value}`,
              })
            }}
            onBlur={() => setTip(null)}
          />
        ))}
      </svg>
      <ChartTooltip tip={tip} />
      <DataTable
        caption="Area series"
        columns={["Week", "Value"]}
        rows={AREA_POINTS.map((p) => [p.label, String(p.value)])}
      />
    </div>
  )
}

const DONUT = [
  { label: "Segment A", value: 40, color: "oklch(0.75 0.12 210)" },
  { label: "Segment B", value: 25, color: "oklch(0.65 0.12 270)" },
  { label: "Segment C", value: 20, color: "oklch(0.7 0.08 250)" },
  { label: "Segment D", value: 15, color: "oklch(0.55 0.06 230)" },
]

export function DemoDonutChart({ className }: { className?: string }) {
  const [tip, setTip] = useState<Tip | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const r = 36
  const c = 2 * Math.PI * r
  const donutSegments = DONUT.map((seg, index) => {
    const dash = (seg.value / 100) * c
    const offset = DONUT.slice(0, index).reduce(
      (sum, s) => sum + (s.value / 100) * c,
      0
    )
    return { ...seg, dash, offset }
  })

  return (
    <div className={cn("relative", className)}>
      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white/35">
        Donut chart · Demo data
      </p>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <svg viewBox="0 0 100 100" className="size-32 shrink-0" aria-hidden="true">
          {donutSegments.map((seg) => {
            return (
              <circle
                key={seg.label}
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth="12"
                strokeDasharray={`${seg.dash} ${c - seg.dash}`}
                strokeDashoffset={-seg.offset}
                tabIndex={0}
                role="button"
                aria-label={`${seg.label}: ${seg.value}%`}
                className="origin-center -rotate-90 cursor-pointer outline-none focus-visible:opacity-100"
                style={{
                  transformOrigin: "50% 50%",
                  opacity: active && active !== seg.label ? 0.35 : 1,
                }}
                onPointerEnter={(e) => {
                  setActive(seg.label)
                  const rect = e.currentTarget.getBoundingClientRect()
                  setTip({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                    label: seg.label,
                    value: `${seg.value}% of total`,
                  })
                }}
                onPointerLeave={() => {
                  setActive(null)
                  setTip(null)
                }}
                onFocus={(e) => {
                  setActive(seg.label)
                  const rect = e.currentTarget.getBoundingClientRect()
                  setTip({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                    label: seg.label,
                    value: `${seg.value}% of total`,
                  })
                }}
                onBlur={() => {
                  setActive(null)
                  setTip(null)
                }}
              />
            )
          })}
          <text
            x="50"
            y="52"
            textAnchor="middle"
            className="fill-white/70 text-[9px]"
          >
            {active ?? "Demo"}
          </text>
        </svg>
        <ul className="space-y-1.5 text-xs text-white/50">
          {DONUT.map((s) => (
            <li key={s.label}>
              <button
                type="button"
                className="flex items-center gap-2 rounded px-1 py-0.5 text-left hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-cyan-300/40"
                onMouseEnter={() => setActive(s.label)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(s.label)}
                onBlur={() => setActive(null)}
              >
                <span
                  className="size-2 rounded-full"
                  style={{ background: s.color }}
                />
                {s.label} · {s.value}%
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ChartTooltip tip={tip} />
      <DataTable
        caption="Donut segments"
        columns={["Segment", "Share"]}
        rows={DONUT.map((s) => [s.label, `${s.value}%`])}
      />
    </div>
  )
}

const RINGS = [
  { label: "Ring A", pct: 72 },
  { label: "Ring B", pct: 48 },
  { label: "Ring C", pct: 91 },
]

export function DemoProgressRings({ className }: { className?: string }) {
  const [tip, setTip] = useState<Tip | null>(null)

  return (
    <div className={cn("", className)}>
      <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.14em] text-white/35">
        Progress rings · Demo data
      </p>
      <div className="flex flex-wrap gap-6">
        {RINGS.map((ring) => {
          const r = 28
          const circ = 2 * Math.PI * r
          const dash = (ring.pct / 100) * circ
          return (
            <button
              key={ring.label}
              type="button"
              className="flex flex-col items-center gap-1 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
              aria-label={`${ring.label}: ${ring.pct} percent`}
              onPointerEnter={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setTip({
                  x: rect.left + rect.width / 2,
                  y: rect.top,
                  label: ring.label,
                  value: `${ring.pct}% complete`,
                  extra: "Sample progress · Demo data",
                })
              }}
              onPointerLeave={() => setTip(null)}
              onFocus={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setTip({
                  x: rect.left + rect.width / 2,
                  y: rect.top,
                  label: ring.label,
                  value: `${ring.pct}% complete`,
                })
              }}
              onBlur={() => setTip(null)}
            >
              <svg viewBox="0 0 72 72" className="size-16" aria-hidden="true">
                <circle
                  cx="36"
                  cy="36"
                  r={r}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="6"
                />
                <circle
                  cx="36"
                  cy="36"
                  r={r}
                  fill="none"
                  stroke="oklch(0.78 0.1 210)"
                  strokeWidth="6"
                  strokeDasharray={`${dash} ${circ - dash}`}
                  strokeLinecap="round"
                  className="-rotate-90 origin-center"
                  style={{ transformOrigin: "50% 50%" }}
                />
                <text
                  x="36"
                  y="40"
                  textAnchor="middle"
                  className="fill-white/80 text-[11px] font-medium"
                >
                  {ring.pct}%
                </text>
              </svg>
              <span className="text-[11px] text-white/40">{ring.label}</span>
            </button>
          )
        })}
      </div>
      <ChartTooltip tip={tip} />
      <DataTable
        caption="Progress rings"
        columns={["Ring", "Percent"]}
        rows={RINGS.map((r) => [r.label, `${r.pct}%`])}
      />
    </div>
  )
}
