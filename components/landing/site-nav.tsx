"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

const links = [
  { href: "/cycle", label: "Cycle" },
  { href: "/oceans", label: "Oceans" },
  { href: "/freshwater", label: "Freshwater" },
  { href: "/climate", label: "Climate" },
  { href: "/people", label: "People" },
  { href: "/science", label: "Science" },
  { href: "/library", label: "Library" },
]

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteNav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full">
      <div
        className={cn(
          "flex w-full items-center justify-between gap-3 px-5 pt-4 transition-colors duration-500 md:px-10 md:pt-5 lg:px-14 xl:px-20",
          scrolled ? "bg-[#061018]/75 pb-3 backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <Link
          href="/"
          className="relative z-50 flex shrink-0 items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-full bg-cyan-400/10"
          >
            <span className="size-2.5 rounded-full bg-gradient-to-br from-cyan-200 to-teal-400" />
          </span>
          <span>
            Water Atlas
            <span className="ml-2 hidden text-[11px] font-normal text-white/35 lg:inline">
              by JSoft
            </span>
          </span>
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-0.5 px-1 py-1 transition-all duration-500 xl:flex",
            scrolled ? "bg-transparent" : "bg-transparent"
          )}
          aria-label="Primary"
        >
          {links.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-2.5 py-1.5 text-sm transition-colors",
                  active
                    ? "bg-white/[0.08] text-white"
                    : "text-white/55 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="relative z-50 flex items-center gap-2">
          <Link
            href="/about"
            className="hidden text-sm text-white/50 hover:text-white sm:inline"
          >
            About
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-0 z-40 bg-[#061018]/96 backdrop-blur-2xl transition-opacity duration-300 xl:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex h-full flex-col justify-center gap-1 overflow-y-auto px-8 py-24">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/[0.06] py-4 text-2xl font-medium text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/about"
            onClick={() => setOpen(false)}
            className="border-b border-white/[0.06] py-4 text-2xl font-medium text-white/70"
          >
            About
          </Link>
        </div>
      </div>
    </header>
  )
}
