"use client"

import { useState } from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

const slices = [
  {
    id: "brief",
    title: "Brief",
    kicker: "Intent",
    body: "Capture product intent once. Constraints, success criteria, and open questions live beside the work — not in a chat graveyard.",
    image: "https://picsum.photos/seed/jsoft-brief-board/1000/1200",
  },
  {
    id: "compose",
    title: "Compose",
    kicker: "Craft",
    body: "Interface, data model, and delivery path evolve together. No handoff cliff between design files and production code.",
    image: "https://picsum.photos/seed/jsoft-compose-ui/1000/1200",
  },
  {
    id: "harden",
    title: "Harden",
    kicker: "Quality",
    body: "Reviews, tests, and access checks as first-class steps — visible before anything is green.",
    image: "https://picsum.photos/seed/jsoft-harden-lab/1000/1200",
  },
  {
    id: "release",
    title: "Release",
    kicker: "Ship",
    body: "Progressive delivery with narrative change logs. Your team knows what shipped and why.",
    image: "https://picsum.photos/seed/jsoft-release-night/1000/1200",
  },
]

export function HorizontalAccordions() {
  const [active, setActive] = useState(0)

  return (
    <section className="relative z-10 px-5 pb-16 md:px-8 md:pb-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-tight text-white">
            The loop, made legible.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/45 md:text-right">
            Hover a slice on desktop. Tap to expand on mobile.
          </p>
        </div>

        {/* Desktop horizontal accordion */}
        <div className="hidden h-[420px] overflow-hidden rounded-2xl border border-indigo-200/[0.1] md:flex">
          {slices.map((slice, index) => {
            const isActive = active === index
            return (
              <button
                key={slice.id}
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-expanded={isActive}
                className={cn(
                  "relative flex h-full overflow-hidden border-r border-white/[0.06] text-left transition-[flex] duration-700 ease-[cubic-bezier(0.15,0.83,0.66,1)] last:border-r-0",
                  isActive ? "flex-[3.2]" : "flex-[0.85]"
                )}
              >
                <div className="absolute inset-0">
                  <Image
                    src={slice.image}
                    alt=""
                    fill
                    sizes="40vw"
                    className={cn(
                      "object-cover grayscale contrast-125 transition-all duration-700",
                      isActive
                        ? "scale-100 opacity-50 brightness-75"
                        : "scale-110 opacity-25 brightness-50"
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1020] via-[#0a1020]/70 to-transparent" />
                </div>

                <div className="relative z-10 flex h-full w-full flex-col justify-between p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                    {slice.kicker}
                  </span>
                  <div>
                    <h3
                      className={cn(
                        "font-medium tracking-tight text-white transition-all duration-500",
                        isActive ? "text-3xl" : "text-lg"
                      )}
                    >
                      {slice.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-4 max-w-sm text-sm leading-relaxed text-white/55 transition-all duration-500",
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-3 opacity-0"
                      )}
                    >
                      {slice.body}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Mobile stacked accordion */}
        <div className="flex flex-col gap-px overflow-hidden rounded-2xl border border-indigo-200/[0.1] bg-indigo-300/[0.07] md:hidden">
          {slices.map((slice, index) => {
            const isActive = active === index
            return (
              <button
                key={slice.id}
                type="button"
                onClick={() => setActive(index)}
                aria-expanded={isActive}
                className="relative overflow-hidden bg-[#0d1528] text-left"
              >
                <div className="relative z-10 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                        {slice.kicker}
                      </span>
                      <h3 className="mt-1 text-xl font-medium tracking-tight text-white">
                        {slice.title}
                      </h3>
                    </div>
                    <span
                      className={cn(
                        "text-white/40 transition-transform duration-300",
                        isActive && "rotate-45"
                      )}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </div>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-out",
                      isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-4 text-sm leading-relaxed text-white/50">
                        {slice.body}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
