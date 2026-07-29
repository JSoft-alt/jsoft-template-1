import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { PageMood } from "@/components/layout/page-mood"
import { journalPosts } from "@/lib/galaxy"

export const metadata: Metadata = {
  title: "Journal",
  description: "Field notes for living in Galaxy Home worlds.",
}

export default function JournalPage() {
  const [featured, ...rest] = journalPosts

  return (
    <>
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8 md:pb-32 md:pt-40">
        <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-medium tracking-tight text-white">
          Journal
        </h1>
        <p className="mt-4 max-w-lg text-base text-white/50">
          Notes from the sky—how people pack, greet neighbors, and read the
          wind on a rail display.
        </p>

        {featured && (
          <Link
            href={`/journal/${featured.slug}`}
            className="group mt-14 grid overflow-hidden rounded-2xl border border-white/[0.08] lg:grid-cols-2"
          >
            <div className="relative min-h-[240px] lg:min-h-[360px]">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#070b14]/40 lg:bg-gradient-to-l" />
            </div>
            <div className="flex flex-col justify-center bg-[#0a101c] p-8 md:p-10">
              <p className="text-xs text-white/40">
                {featured.date} · {featured.read}
              </p>
              <h2 className="mt-3 font-serif text-2xl tracking-tight text-white md:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/50">
                {featured.excerpt}
              </p>
            </div>
          </Link>
        )}

        <ul className="mt-12 divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/journal/${post.slug}`}
                className="flex flex-col gap-2 py-7 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <p className="text-lg font-medium text-white">{post.title}</p>
                  <p className="mt-1 max-w-xl text-sm text-white/45">
                    {post.excerpt}
                  </p>
                </div>
                <p className="shrink-0 text-xs text-white/35">
                  {post.date} · {post.read}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <PageMood mood="graphite" />
    </>
  )
}
