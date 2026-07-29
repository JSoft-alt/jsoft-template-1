import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { HomeDetail } from "@/components/galaxy/home-detail"
import { PageMood } from "@/components/layout/page-mood"
import { getWorld, worlds } from "@/lib/galaxy"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return worlds.map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const w = getWorld(slug)
  if (!w) return { title: "Home" }
  return { title: w.name, description: w.blurb }
}

export default async function HomeWorldPage({ params }: Props) {
  const { slug } = await params
  const world = getWorld(slug)
  if (!world) notFound()
  return (
    <>
      <HomeDetail world={world} />
      <PageMood mood="violet" />
    </>
  )
}
