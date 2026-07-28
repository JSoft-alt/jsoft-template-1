"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { useRef } from "react"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const steps = [
  {
    id: "01",
    title: "Frame the problem",
    body: "Start with a durable brief: audience, constraints, non-goals. JSoft keeps that frame attached to every artifact that follows.",
    image: "https://picsum.photos/seed/jsoft-frame-problem/1400/900",
  },
  {
    id: "02",
    title: "Compose the system",
    body: "Map interfaces, services, and states in one canvas. Designers and engineers share the same vocabulary before a line of code ships.",
    image: "https://picsum.photos/seed/jsoft-compose-system/1400/900",
  },
  {
    id: "03",
    title: "Build in the open",
    body: "Pull requests inherit context. Reviewers see intent, not archaeology. Progress is visible without status theater.",
    image: "https://picsum.photos/seed/jsoft-build-open/1400/900",
  },
  {
    id: "04",
    title: "Ship with narrative",
    body: "Releases carry a clear story for the team and the product. What changed, why it matters, what to watch.",
    image: "https://picsum.photos/seed/jsoft-ship-narrative/1400/900",
  },
]

export function WorkflowStory() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduce || !root.current) return

      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]")
      const fades = gsap.utils.toArray<HTMLElement>("[data-scale-fade]")

      // Card stacking — cards rise and settle as user scrolls
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            y: 80 + index * 24,
            scale: 0.92,
            opacity: 0.35,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "top 42%",
              scrub: 0.8,
            },
          }
        )
      })

      // Image scale & fade scroll paradigm
      fades.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.84, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "top 40%",
              scrub: true,
            },
          }
        )

        gsap.to(el, {
          opacity: 0.25,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "bottom 45%",
            end: "bottom top",
            scrub: true,
          },
        })
      })
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="workflow"
      className="relative z-10 section-pad px-5 md:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 max-w-3xl md:mb-28">
          <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-white text-balance">
            A workflow that reads like a film,{" "}
            <span
              className="mx-1.5 inline-block h-8 w-20 rounded-full bg-cover bg-center align-middle md:h-10 md:w-28"
              style={{
                backgroundImage:
                  "url(https://picsum.photos/seed/jsoft-inline-workflow/240/120)",
                filter: "grayscale(1) contrast(1.2) brightness(0.8)",
              }}
              aria-hidden="true"
            />{" "}
            not a dashboard dump.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/50 md:text-lg">
            Scroll the sequence. Each step stacks with the last — so the path
            from idea to production stays coherent.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl space-y-8 md:space-y-10">
          {steps.map((step, index) => (
            <article
              key={step.id}
              data-stack-card
              className="glass-panel relative overflow-hidden rounded-2xl border border-indigo-200/[0.1]"
              style={{ zIndex: index + 1 }}
            >
              <div className="glass-highlight absolute inset-0 z-10" />
              <div
                data-scale-fade
                className="relative aspect-[16/10] overflow-hidden"
              >
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover grayscale contrast-125 brightness-[0.7] mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1528] via-transparent to-transparent" />
              </div>
              <div className="relative z-10 p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-white/35">
                    {step.id}
                  </span>
                  <span className="text-xs text-white/30">
                    {index + 1} / {steps.length}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-medium tracking-tight text-white md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50 md:text-[15px]">
                  {step.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
