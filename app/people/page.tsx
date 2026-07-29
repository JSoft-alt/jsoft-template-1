import type { Metadata } from "next"
import Image from "next/image"

import { Cite } from "@/components/atlas/cite"
import { ChapterHero, Prose } from "@/components/atlas/section"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "Water and people",
  description:
    "Drinking water, sanitation, and human use—with WHO, EPA, and UNESCO references.",
}

export default function PeoplePage() {
  return (
    <>
      <ChapterHero
        kicker="Chapter"
        title="Water and people"
        lead="Households, farms, cities, and industries depend on reliable water of suitable quality. Access and treatment systems vary widely by place."
      />
      <div className="relative z-10 space-y-16 px-5 pb-24 md:px-8 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-[#071009]/10">
            <Image
              src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1600&q=80"
              alt="Clear drinking water poured into a glass"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#102818]/45" />
          </div>
        </div>

        <Prose>
          <h2 className="text-xl font-medium text-[#071009]">Drinking water</h2>
          <p>
            WHO publishes global fact sheets on drinking-water access and
            quality, including the health importance of safely managed services.
            National agencies such as the U.S. EPA regulate public drinking-water
            systems under law.
          </p>
          <Cite ids={["who-drinking", "epa-drinking"]} />

          <h2 className="pt-8 text-xl font-medium text-[#071009]">Sanitation</h2>
          <p>
            Sanitation systems protect people and waterways by separating waste
            from living environments. WHO tracks sanitation coverage and its
            public-health significance worldwide.
          </p>
          <Cite ids={["who-sanitation"]} />

          <h2 className="pt-8 text-xl font-medium text-[#071009]">
            Agriculture and cities
          </h2>
          <p>
            UNESCO’s World Water Assessment Programme synthesizes how water is
            used across food production, energy, industry, and settlements.
            Exact shares vary by country and year—use the latest WWAP reports for
            figures.
          </p>
          <Cite ids={["unesco-wwap"]} />
        </Prose>

        <div className="mx-auto max-w-3xl rounded-2xl border border-[#071009]/08 bg-white/40 p-6 md:p-8">
          <p className="text-sm leading-relaxed text-[#071009]/60">
            This chapter summarizes authoritative public pages. It is not a
            policy recommendation and does not replace local water-quality
            advisories or utility data.
          </p>
        </div>
      </div>
      <PageMood mood="amber" />
    </>
  )
}
