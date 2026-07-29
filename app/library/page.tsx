import type { Metadata } from "next"

import { LibraryIndex } from "@/components/atlas/library-index"
import { SourceList } from "@/components/atlas/cite"
import { ChapterHero } from "@/components/atlas/section"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "Library",
  description: "Glossary and source list for Water Atlas.",
}

export default function LibraryPage() {
  return (
    <>
      <ChapterHero
        kicker="Reference"
        title="Library"
        lead="Search glossary terms, filter by topic, and follow links to chapter pages and primary sources."
      />
      <div className="relative z-10 px-5 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto max-w-3xl">
          <LibraryIndex />
          <div className="mt-20 border-t border-[#071009]/08 pt-12">
            <h2 className="text-xl font-medium text-[#071009]">Source index</h2>
            <p className="mt-3 text-sm text-[#071009]/50">
              Primary pages used across Water Atlas. Always prefer the live
              agency page for the latest wording and data products.
            </p>
            <SourceList />
          </div>
        </div>
      </div>
      <PageMood mood="graphite" />
    </>
  )
}
