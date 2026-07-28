"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import Link from "next/link"
import { useRef } from "react"

import { HeroPixelField } from "@/components/landing/hero-pixel-field"

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduce || !root.current) return

      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-hero-reveal]",
          { opacity: 0, y: 28, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.05,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.1,
          }
        )
      }, root)

      return () => ctx.revert()
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="top"
      className="relative z-10 flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-32 md:px-8 md:pb-32 md:pt-36"
    >
      <HeroPixelField />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <p
          data-hero-reveal
          className="mb-8 max-w-xl text-[13px] font-medium uppercase tracking-[0.22em] text-white/40"
        >
          Software development platform
        </p>

        <h1
          data-hero-reveal
          className="hero-headline max-w-6xl font-medium text-white text-balance"
        >
          Shape software with the calm of a studio.
        </h1>

        <p
          data-hero-reveal
          className="mt-8 max-w-2xl text-base leading-relaxed text-white/55 md:text-lg"
        >
          JSoft brings design, engineering, and release into one deliberate
          workspace — so teams ship products that feel considered, not rushed.
        </p>

        <div
          data-hero-reveal
          className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <Link
            href="/waitlist"
            className="btn-dual inline-flex h-12 min-w-[11.5rem] items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-zinc-950"
          >
            <span className="btn-dual-label">Join the waitlist</span>
            <span className="btn-dual-clone" aria-hidden="true">
              Join the waitlist
            </span>
          </Link>
          <Link
            href="/platform"
            className="inline-flex h-12 min-w-[11.5rem] items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/25 hover:bg-white/[0.06]"
          >
            Explore the platform
          </Link>
        </div>
      </div>

      {/* Atmospheric product frame under CTAs */}
      <div
        data-hero-reveal
        className="relative z-10 mt-20 w-full max-w-5xl md:mt-24"
      >
        <div className="glass-panel relative overflow-hidden rounded-2xl border border-cyan-200/[0.12] bg-[#10182c]/85 shadow-[0_0_0_1px_rgba(129,140,248,0.06),0_24px_80px_-32px_rgba(56,189,248,0.18)]">
          <div className="glass-highlight absolute inset-0 z-10" />
          <div className="flex items-center gap-2 border-b border-indigo-200/[0.08] px-4 py-3">
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="ml-3 font-mono text-[11px] tracking-wide text-white/35">
              jsoft · workspace
            </span>
          </div>
          <div className="grid grid-cols-12 gap-px bg-indigo-300/[0.06]">
            <div className="col-span-4 hidden min-h-[220px] bg-[#0d1629] p-5 md:block md:min-h-[280px]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/30">
                Spec
              </p>
              <ul className="mt-5 space-y-3">
                {["Product brief", "Interface contracts", "Release notes"].map(
                  (item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/55"
                    >
                      <span className="size-1.5 rounded-full bg-cyan-200/50" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
            <div className="col-span-12 min-h-[220px] bg-[#111b30] p-5 md:col-span-8 md:min-h-[280px]">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/30">
                    Active stream
                  </p>
                  <p className="mt-4 max-w-md text-2xl font-medium tracking-tight text-white md:text-3xl">
                    From intent to shipped — without the noise.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    { label: "Design", w: "72%" },
                    { label: "Build", w: "54%" },
                    { label: "Ship", w: "88%" },
                  ].map((row) => (
                    <div key={row.label} className="space-y-2">
                      <p className="text-xs text-white/40">{row.label}</p>
                      <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300/90 via-indigo-300/85 to-violet-300/90"
                          style={{ width: row.w }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
