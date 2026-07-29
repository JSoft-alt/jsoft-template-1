"use client"

import { useState } from "react"

import { MoleculeDiagram } from "@/components/atlas/aquifer-diagram"
import { Cite } from "@/components/atlas/cite"
import { ChapterHero } from "@/components/atlas/section"
import { PageMood } from "@/components/layout/page-mood"
import { cn } from "@/lib/utils"

const phases = [
  {
    id: "solid",
    label: "Ice",
    body: "In ice, molecules form an open lattice. Ice is less dense than liquid water near freezing, so ice floats.",
  },
  {
    id: "liquid",
    label: "Liquid",
    body: "In liquid water, hydrogen bonds continually form and break, allowing flow while keeping cohesion high.",
  },
  {
    id: "gas",
    label: "Vapor",
    body: "As vapor, molecules move freely in air. Cooling vapor can condense into droplets or deposit as ice crystals.",
  },
]

export default function SciencePage() {
  const [phase, setPhase] = useState(1)
  const p = phases[phase]!

  return (
    <>
      <ChapterHero
        kicker="Chapter"
        title="The science of water"
        lead="A small molecule with strong effects: polarity, hydrogen bonding, density anomalies, and phase changes shape weather, oceans, and life."
      />
      <div className="relative z-10 space-y-20 px-5 pb-24 md:px-8 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-medium text-[#071009]">Molecule</h2>
          <MoleculeDiagram />
          <Cite ids={["usgs-water-cycle"]} />
        </div>

        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-medium text-[#071009]">States of matter</h2>
          <div className="flex flex-wrap gap-2">
            {phases.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPhase(i)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm",
                  phase === i
                    ? "bg-white text-zinc-950"
                    : "border border-[#071009]/12 text-[#071009]/60"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-[#071009]/08 bg-white/40 p-6">
            <h3 className="text-lg font-medium text-[#071009]">{p.label}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#071009]/60">{p.body}</p>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#071009]/55">
            Surface tension—the “skin” on liquid water—comes from cohesion among
            surface molecules. It helps insects walk on water and shapes
            droplets.
          </p>
          <Cite ids={["usgs-water-cycle", "nasa-water-cycle"]} />
        </div>
      </div>
      <PageMood mood="teal" />
    </>
  )
}
