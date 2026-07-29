import type { Metadata } from "next"

import { ExploreMap } from "@/components/galaxy/explore-map"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "Explore",
  description:
    "Browse Galaxy Home worlds by climate and region. Save places and open home details.",
}

export default function ExplorePage() {
  return (
    <>
      <ExploreMap />
      <PageMood mood="cobalt" />
    </>
  )
}
