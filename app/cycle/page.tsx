import type { Metadata } from "next"
import Image from "next/image"

import { CycleDiagram, DropJourney } from "@/components/atlas/cycle-diagram"
import { Cite } from "@/components/atlas/cite"
import { ChapterHero, Panel, Prose } from "@/components/atlas/section"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "The water cycle",
  description:
    "Evaporation, condensation, precipitation, infiltration, runoff, groundwater, and storage—with interactive diagrams and USGS/NASA sources.",
}

export default function CyclePage() {
  return (
    <>
      <ChapterHero
        kicker="Chapter"
        title="The water cycle"
        lead="Water moves continuously between the ocean, atmosphere, land, ice, and underground. Solar energy and gravity drive most of that motion."
      />

      <div className="relative z-10 px-5 pb-16 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="relative mb-16 aspect-[21/9] overflow-hidden rounded-2xl border border-[#071009]/10">
            <Image
              src="https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=80"
              alt="Clouds over a bright sky and distant landscape"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#102818]/35" />
          </div>

          <Prose className="mb-16">
            <p>
              The water cycle describes how water changes state and location. It
              includes evaporation and plant transpiration, condensation into
              clouds, precipitation, infiltration into soils, runoff into
              streams, and storage in oceans, ice, lakes, and aquifers.
            </p>
            <Cite ids={["usgs-water-cycle", "nasa-water-cycle"]} />
          </Prose>

          <h2 className="mb-8 text-2xl font-medium text-[#071009]">
            Interactive cycle
          </h2>
          <Panel label="Hover or focus a process">
            <CycleDiagram />
          </Panel>

          <div className="mt-20">
            <h2 className="mb-8 text-2xl font-medium text-[#071009]">
              Journey of a water molecule
            </h2>
            <DropJourney />
          </div>
        </div>
      </div>
      <PageMood mood="cobalt" />
    </>
  )
}
