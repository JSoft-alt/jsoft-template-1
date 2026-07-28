import Link from "next/link"

const explore = [
  { href: "/platform", label: "Platform" },
  { href: "/workflow", label: "Workflow" },
  { href: "/waitlist", label: "Waitlist" },
]

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-indigo-200/[0.08] px-5 pb-12 pt-16 md:px-8 md:pb-16 md:pt-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
          >
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.04]"
            >
              <span className="block size-2 rounded-[2px] bg-white" />
            </span>
            JSoft
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/40">
            A software development platform for teams who design, build, and
            ship with intention.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/30">
              Explore
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/55">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/30">
              Legal
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/55">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/30">
              Status
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/45">
              Template demo. Private preview narrative. Waitlist is local-only.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-3 border-t border-indigo-200/[0.06] pt-8 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} JSoft. All rights reserved.</p>
        <p className="font-mono tracking-wide">Demo template · no data stored</p>
      </div>
    </footer>
  )
}
