import type { Metadata } from "next"
import Link from "next/link"

import { PageHero } from "@/components/page-hero"
import { WorkspaceVisual } from "@/components/platform/workspace-visual"

export const metadata: Metadata = {
  title: "Platform",
  description:
    "The JSoft workspace for product thinking, design collaboration, engineering handoff, and release clarity.",
}

const pillars = [
  {
    title: "Product thinking",
    body: "Keep problem frames, constraints, and success criteria in the same place the work lives — so decisions compound instead of scatter.",
  },
  {
    title: "Design collaboration",
    body: "Shared vocabulary between design and engineering. Tokens, contracts, and flows that stay honest under change.",
  },
  {
    title: "Engineering handoff",
    body: "No cliff between Figma and production. Context travels with every branch, review, and merge.",
  },
  {
    title: "Release clarity",
    body: "Ship with narrative. Teams know what changed, why it matters, and what to observe after release.",
  },
]

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="One workspace for how serious teams build software."
        description="JSoft is structured around the full arc of product work — not a pile of disconnected tools. Product thinking, design, engineering, and release share one deliberate surface."
      />

      <section className="relative z-10 px-5 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <WorkspaceVisual />
        </div>
      </section>

      <section className="relative z-10 px-5 pb-24 md:px-8 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl md:mb-16">
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium leading-[1.1] tracking-tight text-white">
              Four surfaces. One continuous thread.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/50">
              Each pillar is intentionally quiet — dense where it matters, empty
              where noise usually lives.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-indigo-200/[0.1] bg-indigo-300/[0.07] md:grid-cols-2">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="bg-[#0d1528] p-7 md:p-9"
              >
                <span className="font-mono text-[11px] tracking-[0.18em] text-cyan-200/40">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-xl font-medium tracking-tight text-white md:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/50 md:text-[15px]">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href="/workflow"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 text-sm font-medium text-white transition-colors hover:border-white/25 hover:bg-white/[0.06]"
            >
              See the workflow
            </Link>
            <Link
              href="/waitlist"
              className="btn-dual inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-zinc-950"
            >
              <span className="btn-dual-label">Join the waitlist</span>
              <span className="btn-dual-clone" aria-hidden="true">
                Join the waitlist
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
