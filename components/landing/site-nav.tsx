"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/platform", label: "Platform" },
  { href: "/workflow", label: "Workflow" },
  { href: "/waitlist", label: "Waitlist" },
]

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteNav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pt-5 md:px-8">
        <Link
          href="/"
          className="relative z-50 flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.04]"
          >
            <span className="block size-2 rounded-[2px] bg-white" />
          </span>
          <span className="tracking-tight">JSoft</span>
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-1 rounded-full border px-1.5 py-1.5 transition-all duration-500 md:flex",
            scrolled
              ? "border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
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
            href="/waitlist"
            className="btn-dual hidden h-10 items-center rounded-full bg-white px-5 text-sm font-medium text-zinc-950 md:inline-flex"
          >
            <span className="btn-dual-label">Join waitlist</span>
            <span className="btn-dual-clone" aria-hidden="true">
              Join waitlist
            </span>
          </Link>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white backdrop-blur-md md:hidden"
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
          "fixed inset-0 z-40 bg-[#0a1020]/95 backdrop-blur-2xl transition-opacity duration-300 md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex h-full flex-col justify-center gap-2 px-8">
          {links.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b border-white/[0.06] py-5 text-3xl font-medium tracking-tight transition-colors",
                  active ? "text-white" : "text-white/70"
                )}
              >
                {link.label}
              </Link>
            )
          })}
          <Link
            href="/waitlist"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white text-sm font-medium text-zinc-950"
          >
            Join waitlist
          </Link>
        </div>
      </div>
    </header>
  )
}
