import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { PageMood } from "@/components/layout/page-mood"
import { getJournal, journalPosts } from "@/lib/galaxy"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return journalPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getJournal(slug)
  if (!post) return { title: "Journal" }
  return { title: post.title, description: post.excerpt }
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params
  const post = getJournal(slug)
  if (!post) notFound()

  return (
    <>
      <article className="relative z-10">
        <div className="relative h-[40vh] min-h-[240px] w-full">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/40 to-transparent" />
        </div>
        <div className="mx-auto max-w-2xl px-5 pb-24 pt-10 md:px-8 md:pb-32">
          <p className="text-xs text-white/40">
            {post.date} · {post.read}
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight text-white">
            {post.title}
          </h1>
          <p className="mt-8 text-[15px] leading-[1.8] text-white/55">
            {post.excerpt}
          </p>
          <p className="mt-6 text-[15px] leading-[1.8] text-white/55">
            On the rail display, wind is drawn as soft bands. Cooler colors mean
            slower air; warmer bands mean gusts. Stand still for a minute before
            you trust the color—it lags the real breeze by a few seconds.
          </p>
          <p className="mt-6 text-[15px] leading-[1.8] text-white/55">
            Pack less furniture than you think you need. Most ledges already have
            a shell and a hatch. What people miss is a good lamp and a way to
            dim the path lights when guests leave.
          </p>
          <aside className="my-10 border-l border-cyan-200/30 pl-4 text-sm leading-relaxed text-white/50 italic">
            Leave a lantern half-on if someone is expected after midnight. Full
            on means you are awake and welcome company.
          </aside>
          <p className="text-[15px] leading-[1.8] text-white/55">
            Galaxy Home keeps these notes next to the map so you can read them
            while you decide where to land—not as a separate marketing blog.
          </p>
          <Link
            href="/journal"
            className="mt-12 inline-flex text-sm text-cyan-100/70 hover:text-cyan-100"
          >
            All journal notes
          </Link>
        </div>
      </article>
      <PageMood mood="graphite" />
    </>
  )
}
