import Link from "next/link"

const links = [
  { href: "/explore", label: "Explore" },
  { href: "/journal", label: "Journal" },
  { href: "/create", label: "Create" },
  { href: "/account", label: "Account" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] px-5 pb-12 pt-14 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-medium text-white">Galaxy Home</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/40">
            Find a quiet place in the sky, save it, and shape a home that fits
            how you live. A product concept designed by JSoft.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/50">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-2 border-t border-white/[0.05] pt-8 text-xs text-white/30 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Galaxy Home · by JSoft</p>
        <p>Concept product · sample data where noted</p>
      </div>
    </footer>
  )
}
