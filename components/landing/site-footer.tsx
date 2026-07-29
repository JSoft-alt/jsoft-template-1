import Link from "next/link"

const chapters = [
  { href: "/cycle", label: "Cycle" },
  { href: "/oceans", label: "Oceans" },
  { href: "/freshwater", label: "Freshwater" },
  { href: "/climate", label: "Climate" },
  { href: "/people", label: "People" },
  { href: "/science", label: "Science" },
  { href: "/library", label: "Library" },
  { href: "/about", label: "About" },
]

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

export function SiteFooter() {
  return (
    <footer className="relative z-10 w-full border-t border-white/[0.06] px-5 pb-12 pt-14 md:px-10 lg:px-14 xl:px-20">
      <div className="flex w-full flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <p className="text-sm font-medium text-white">Water Atlas</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/40">
            An educational publication about water as a physical system, a living
            environment, a human resource, and a climate signal. A demonstration
            project by JSoft.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10">
          <div>
            <p className="text-xs tracking-[0.14em] text-white/30 uppercase">
              Chapters
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/50">
              {chapters.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs tracking-[0.14em] text-white/30 uppercase">
              Legal
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/50">
              {legal.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-12 flex w-full flex-col gap-2 border-t border-white/[0.05] pt-8 text-xs text-white/30 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Water Atlas · by JSoft</p>
        <p>Cited sources · educational demo</p>
      </div>
    </footer>
  )
}
