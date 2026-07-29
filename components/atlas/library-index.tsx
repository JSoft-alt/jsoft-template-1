"use client"

import Link from "next/link"
import { useMemo, useState } from "react"

import { glossary } from "@/lib/sources"
import { cn } from "@/lib/utils"

const tags = ["all", "cycle", "oceans", "freshwater", "climate", "science"] as const

export function LibraryIndex() {
  const [q, setQ] = useState("")
  const [tag, setTag] = useState<(typeof tags)[number]>("all")

  const list = useMemo(() => {
    return glossary.filter((g) => {
      if (tag !== "all" && !g.tags.includes(tag)) return false
      if (
        q &&
        !`${g.term} ${g.definition}`.toLowerCase().includes(q.toLowerCase())
      )
        return false
      return true
    })
  }, [q, tag])

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-[#071009]/08 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search terms"
          className="h-11 w-full max-w-md rounded-full border border-[#071009]/12 bg-white/60 px-4 text-sm text-[#071009] placeholder:text-[#071009]/30 outline-none focus:border-[#183f24]/50"
        />
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs capitalize",
                tag === t
                  ? "bg-white text-zinc-950"
                  : "border border-[#071009]/12 text-[#071009]/55"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-sm text-[#071009]/55">No terms match that search.</p>
          <button
            type="button"
            className="mt-4 text-sm text-[#102818]/70 hover:underline"
            onClick={() => {
              setQ("")
              setTag("all")
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-white/[0.06]">
          {list.map((g) => (
            <li key={g.id} className="py-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-medium text-[#071009]">{g.term}</h2>
                {g.href ? (
                  <Link
                    href={g.href}
                    className="text-xs text-[#102818]/70 hover:text-[#102818]"
                  >
                    Open related chapter
                  </Link>
                ) : null}
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#071009]/55">
                {g.definition}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[#071009]/10 px-2 py-0.5 text-[11px] text-[#071009]/40"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
