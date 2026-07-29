import type { Metadata } from "next"
import Link from "next/link"

import { SourceList } from "@/components/atlas/cite"
import { ChapterHero, Prose } from "@/components/atlas/section"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "About",
  description: "About Water Atlas, source standards, and JSoft.",
}

export default function AboutPage() {
  return (
    <>
      <ChapterHero
        kicker="About"
        title="About Water Atlas"
        lead="Water Atlas is an educational demonstration by JSoft: a multi-page publication that explains water with diagrams, careful layout, and cited public sources."
      />
      <div className="relative z-10 px-5 pb-24 md:px-8 md:pb-36">
        <Prose>
          <h2 className="text-xl font-medium text-[#071009]">Purpose</h2>
          <p>
            The project shows how a digital publication can teach a complex
            Earth system—using interaction only where it clarifies processes,
            scale, or data.
          </p>
          <h2 className="pt-8 text-xl font-medium text-[#071009]">Sources</h2>
          <p>
            Factual claims are tied to public pages from agencies such as USGS,
            NOAA, NASA, EPA, UNESCO, and WHO. Charts that use simplified demo
            series for interaction design say so explicitly and still point to
            the official vital-signs pages.
          </p>
          <h2 className="pt-8 text-xl font-medium text-[#071009]">Limitations</h2>
          <p>
            This is not a substitute for textbooks, local water authorities, or
            operational climate services. Regional numbers change; always read
            the linked sources.
          </p>
          <h2 className="pt-8 text-xl font-medium text-[#071009]">Visual methods</h2>
          <p>
            Photography comes from Unsplash. Diagrams are original SVG/CSS.
            Motion is restrained and respects reduced-motion preferences.
          </p>
          <p className="pt-6">
            <Link href="/library" className="text-[#102818] hover:underline">
              Browse the library
            </Link>
          </p>
        </Prose>
        <div className="mx-auto mt-16 max-w-2xl">
          <h2 className="text-lg font-medium text-[#071009]">Source acknowledgments</h2>
          <SourceList />
        </div>
      </div>
      <PageMood mood="graphite" />
    </>
  )
}
