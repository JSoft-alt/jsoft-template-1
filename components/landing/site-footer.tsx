import Link from "next/link"
import { Icon } from "@iconify/react"

const chapters = [
  { href: "/cycle", label: "Cycle" },
  { href: "/oceans", label: "Oceans" },
  { href: "/freshwater", label: "Freshwater" },
  { href: "/climate", label: "Climate" },
  { href: "/people", label: "People" },
  { href: "/science", label: "Science" },
]

const meta = [
  { href: "/library", label: "Library" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

export function SiteFooter() {
  return (
    <footer className="relative z-10 w-full border-t border-[#071009]/10 bg-[#f4f1ea] px-5 pb-12 pt-14 md:px-10 lg:px-14 xl:px-20">
      <div className="flex w-full flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-[#071009]">
            <Icon icon="solar:star-linear" className="size-4" />
            Water&nbsp;Atlas
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#071009]/55">
            An educational atlas of Earth’s water systems—with cited sources and
            interactive diagrams.
          </p>
        </div>
        <div className="flex gap-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#071009]/40 uppercase">
              Chapters
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium text-[#071009]/65">
              {chapters.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="hover:text-[#071009]">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#071009]/40 uppercase">
              Meta
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium text-[#071009]/65">
              {meta.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="hover:text-[#071009]">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-12 flex w-full flex-col gap-2 border-t border-[#071009]/08 pt-8 text-xs text-[#071009]/40 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Water&nbsp;Atlas · by JSoft</p>
        <p>Cited sources · educational demo</p>
      </div>
    </footer>
  )
}
