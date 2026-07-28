"use client"

import Image from "next/image"
import { ArrowUpRight, GitBranch, Layers, Terminal } from "lucide-react"

/**
 * Gapless bento — 12 cols × 3 rows = 36 cells
 * Card A: 8×2 = 16
 * Card B: 4×1 = 4
 * Card C: 4×1 = 4
 * Card D: 6×1 = 6
 * Card E: 6×1 = 6
 * Total: 36 — zero empty cells. grid-flow-dense applied.
 */
const cards = [
  {
    id: "design",
    title: "Design systems that stay honest",
    body: "Shared tokens, living specs, and interface contracts that engineers actually open — not slide decks that rot in a drive.",
    className: "md:col-span-8 md:row-span-2",
    image: "https://picsum.photos/seed/jsoft-design-lab/1200/900",
    icon: Layers,
  },
  {
    id: "build",
    title: "Build with context",
    body: "Every branch carries the brief, the decisions, and the edge cases.",
    className: "md:col-span-4",
    image: null,
    icon: Terminal,
  },
  {
    id: "review",
    title: "Review that teaches",
    body: "Structured diffs with intent, not drive-by comments.",
    className: "md:col-span-4",
    image: null,
    icon: GitBranch,
  },
  {
    id: "ship",
    title: "Ship on purpose",
    body: "Release trains, staged rollouts, and calm post-ship rituals.",
    className: "md:col-span-6",
    image: "https://picsum.photos/seed/jsoft-deploy-room/900/700",
    icon: null,
  },
  {
    id: "trace",
    title: "Trace every decision",
    body: "From first sketch to production hash — one continuous thread.",
    className: "md:col-span-6",
    image: "https://picsum.photos/seed/jsoft-trace-graph/900/700",
    icon: null,
  },
] as const

export function BentoSection() {
  return (
    <section id="platform" className="relative z-10 section-pad px-5 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl md:mb-20">
          <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.1] tracking-tight text-white text-balance">
            One platform for how serious teams{" "}
            <span
              className="mx-1.5 inline-block h-8 w-16 rounded-full bg-cover bg-center align-middle md:h-10 md:w-24"
              style={{
                backgroundImage:
                  "url(https://picsum.photos/seed/jsoft-inline-craft/200/100)",
                filter: "grayscale(1) contrast(1.15) brightness(0.85)",
              }}
              aria-hidden="true"
            />{" "}
            design, build, and ship.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/50 md:text-lg">
            Dense tools. Quiet surfaces. No theater — just the work, arranged
            so it compounds.
          </p>
        </div>

        <div className="grid auto-rows-[minmax(220px,auto)] grid-flow-dense grid-cols-1 gap-px overflow-hidden rounded-2xl border border-indigo-200/[0.1] bg-indigo-300/[0.07] md:grid-cols-12">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <article
                key={card.id}
                className={`group relative col-span-1 flex flex-col justify-between overflow-hidden bg-[#0d1528] p-6 md:p-8 ${card.className}`}
              >
                {card.image ? (
                  <div className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-700 group-hover:opacity-55">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 60vw"
                      className="object-cover grayscale contrast-125 brightness-75 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1528] via-[#0d1528]/80 to-[#0d1528]/30" />
                  </div>
                ) : null}

                <div className="relative z-10 flex items-start justify-between gap-4">
                  {Icon ? (
                    <Icon
                      className="size-5 text-white/40"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/30">
                      {card.id}
                    </span>
                  )}
                  <ArrowUpRight
                    className="size-4 text-white/25 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/60"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <div className="relative z-10 mt-10 md:mt-16">
                  <h3 className="max-w-md text-xl font-medium tracking-tight text-white md:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/50 md:text-[15px]">
                    {card.body}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
