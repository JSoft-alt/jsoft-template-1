"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"

import { Hero } from "@/components/landing/hero"
import { PageMood } from "@/components/layout/page-mood"
import { worlds } from "@/lib/galaxy"

gsap.registerPlugin(ScrollTrigger, useGSAP)

function HomeInterest() {
  return (
    <section className="relative z-10 px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-tight text-white">
          Three ways people use Galaxy Home
        </h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] md:grid-cols-3">
          {[
            {
              t: "Browse the map",
              b: "Filter by climate and height. Open a world to see rooms, neighbors, and wind notes.",
              href: "/explore",
            },
            {
              t: "Read the journal",
              b: "Short field notes on living above the weather—packing, paths, and quiet etiquette.",
              href: "/journal",
            },
            {
              t: "Draft a room",
              b: "Pick shell, light, and view. Save a layout before you claim a permanent address.",
              href: "/create",
            },
          ].map((item) => (
            <Link
              key={item.t}
              href={item.href}
              className="bg-[#0a101c] p-8 transition-colors hover:bg-[#0e1628] md:p-10"
            >
              <p className="text-lg font-medium text-white">{item.t}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/45">{item.b}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function HomeDesire() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduce || !root.current) return
      gsap.utils.toArray<HTMLElement>("[data-home-card]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.92, opacity: 0.45 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "top 52%",
              scrub: true,
            },
          }
        )
      })
    },
    { scope: root }
  )

  const picks = worlds.slice(0, 3)

  return (
    <section ref={root} className="relative z-10 px-5 pb-28 md:px-8 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between gap-4">
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-tight text-white">
            Homes open this season
          </h2>
          <Link
            href="/explore"
            className="text-sm text-cyan-100/60 hover:text-cyan-100"
          >
            Full map
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {picks.map((w) => (
            <Link
              key={w.slug}
              href={`/homes/${w.slug}`}
              data-home-card
              className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101c]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={w.image}
                  alt={w.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent" />
                <div
                  className="absolute inset-0 mix-blend-soft-light opacity-40"
                  style={{ backgroundColor: w.accent }}
                />
              </div>
              <div className="p-5">
                <p className="text-lg font-medium text-white">{w.name}</p>
                <p className="mt-1 text-sm text-white/45">
                  {w.region} · {w.elevation}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function HomeCta() {
  return (
    <section className="relative z-10 px-5 pb-28 md:px-8 md:pb-36">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-2xl font-medium tracking-tight text-white md:text-3xl">
          Ready to claim a ledge?
        </h2>
        <p className="mt-4 text-sm text-white/50">
          Start with a draft room, or open the map and save a few worlds first.
        </p>
        <Link
          href="/create"
          className="btn-dual mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-zinc-950"
        >
          <span className="btn-dual-label">Begin a home</span>
          <span className="btn-dual-clone" aria-hidden="true">
            Begin a home
          </span>
        </Link>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeInterest />
      <HomeDesire />
      <HomeCta />
      <PageMood mood="cobalt" />
    </>
  )
}
