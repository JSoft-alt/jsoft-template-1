"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

const links = [
  { href: "/explore", label: "Explore" },
  { href: "/journal", label: "Journal" },
  { href: "/create", label: "Create" },
  { href: "/account", label: "Account" },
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
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 md:px-8">
        <Link
          href="/"
          className="relative z-50 flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-400/10"
          >
            <span className="size-2 rounded-full bg-gradient-to-br from-cyan-200 to-violet-300" />
          </span>
          <span>
            Galaxy Home
            <span className="ml-2 hidden text-[11px] font-normal text-white/35 sm:inline">
              by JSoft
            </span>
          </span>
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-1 rounded-full border px-1.5 py-1.5 transition-all duration-500 md:flex",
            scrolled
              ? "border-white/10 bg-[#0a1020]/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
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
                  "rounded-full px-4 py-2 text-sm transition-colors",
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
            href="/create"
            className="btn-dual hidden h-10 items-center rounded-full bg-white px-5 text-sm font-medium text-zinc-950 sm:inline-flex"
          >
            <span className="btn-dual-label">Begin a home</span>
            <span className="btn-dual-clone" aria-hidden="true">
              Begin a home
            </span>
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white md:hidden"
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
          "fixed inset-0 z-40 bg-[#09090b]/96 backdrop-blur-2xl transition-opacity duration-300 md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex h-full flex-col justify-center gap-1 px-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/[0.06] py-5 text-3xl font-medium tracking-tight text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/create"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white text-sm font-medium text-zinc-950"
          >
            Begin a home
          </Link>
        </div>
      </div>
    </header>
  )
}
