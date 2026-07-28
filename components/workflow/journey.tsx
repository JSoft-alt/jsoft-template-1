"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"
import { useRef, useState } from "react"

import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const stages = [
  {
    id: "idea",
    title: "Idea",
    body: "Capture the problem, audience, and non-goals in a durable brief — not a chat thread that evaporates.",
  },
  {
    id: "plan",
    title: "Plan",
    body: "Shape the system: interfaces, constraints, and success criteria shared by design and engineering.",
  },
  {
    id: "build",
    title: "Build",
    body: "Implement with context attached. Reviews teach. Progress is visible without status theater.",
  },
  {
    id: "ship",
    title: "Ship",
    body: "Release with a clear narrative — what changed, why it matters, and what to watch next.",
  },
] as const

export function WorkflowJourney() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduce || !root.current) return

      const cards = gsap.utils.toArray<HTMLElement>("[data-journey-step]")
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 65%",
          end: "bottom 45%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        })

        gsap.fromTo(
          card,
          { opacity: 0.35, y: 36 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 50%",
              scrub: 0.6,
            },
          }
        )
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} className="relative z-10 px-5 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky progress rail */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-white/40">
              Progression
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-white md:text-4xl">
              Idea to ship, without losing the thread.
            </h2>
            <ol className="mt-10 space-y-3" aria-label="Workflow stages">
              {stages.map((stage, index) => (
                <li key={stage.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActive(index)
                      document
                        .getElementById(`journey-${stage.id}`)
                        ?.scrollIntoView({ behavior: "smooth", block: "center" })
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                      active === index
                        ? "border-cyan-200/20 bg-white/[0.05] text-white"
                        : "border-transparent text-white/40 hover:text-white/70"
                    )}
                    aria-current={active === index ? "step" : undefined}
                  >
                    <span className="font-mono text-xs text-cyan-200/50">
                      0{index + 1}
                    </span>
                    <span className="text-sm font-medium">{stage.title}</span>
                  </button>
                </li>
              ))}
            </ol>

            <Link
              href="/waitlist"
              className="btn-dual mt-10 inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-zinc-950"
            >
              <span className="btn-dual-label">Join the waitlist</span>
              <span className="btn-dual-clone" aria-hidden="true">
                Join the waitlist
              </span>
            </Link>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-6 lg:col-span-8">
          {stages.map((stage, index) => (
            <article
              key={stage.id}
              id={`journey-${stage.id}`}
              data-journey-step
              className={cn(
                "glass-panel relative overflow-hidden rounded-2xl border p-7 md:p-10",
                active === index
                  ? "border-cyan-200/20"
                  : "border-indigo-200/[0.08]"
              )}
            >
              <div className="glass-highlight absolute inset-0" />
              <div className="relative z-10">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-white/35">
                    0{index + 1} · {stage.title.toUpperCase()}
                  </span>
                  <span
                    className="h-1.5 flex-1 max-w-[8rem] rounded-full bg-white/[0.06]"
                    aria-hidden="true"
                  >
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-cyan-300/80 to-violet-300/70 transition-all duration-500"
                      style={{ width: active >= index ? "100%" : "18%" }}
                    />
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-medium tracking-tight text-white md:text-3xl">
                  {stage.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/50">
                  {stage.body}
                </p>

                {/* Abstract stage diagram */}
                <div className="mt-8 grid grid-cols-4 gap-2" aria-hidden="true">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "h-16 rounded-lg border",
                        i <= index
                          ? "border-cyan-200/15 bg-gradient-to-b from-cyan-400/10 to-indigo-500/5"
                          : "border-white/[0.04] bg-white/[0.02]"
                      )}
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
