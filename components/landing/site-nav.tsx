"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Icon } from "@iconify/react"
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

export function SiteNav({ ready = true }: { ready?: boolean }) {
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
    <header
      data-enter
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-opacity duration-500",
        ready ? "opacity-100" : "opacity-0"
      )}
    >
      <div
        className={cn(
          "flex w-full items-center justify-between gap-3 px-5 py-4 transition-all duration-500 md:px-10 lg:px-14 xl:px-20",
          scrolled
            ? "border-b border-[#071009]/08 bg-[#f4f1ea]/85 backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <Link
          href="/"
          className="relative z-50 flex shrink-0 items-center gap-2 text-sm font-semibold text-[#071009]"
        >
          <Icon icon="solar:star-linear" className="size-5" />
          Water&nbsp;Atlas
        </Link>

        <nav
          className="hidden items-center gap-1 xl:flex"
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
                  "rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "capsule-tab-active text-[#071009]"
                    : "text-[#071009]/55 hover:text-[#071009]"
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
            className="hidden rounded-full border border-[#071009]/15 bg-white/50 px-4 py-2 text-xs font-semibold text-[#071009] backdrop-blur-md sm:inline"
          >
            About
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-[#071009]/12 bg-white/40 text-[#071009] backdrop-blur-md xl:hidden"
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
          "fixed inset-0 z-40 bg-[#f4f1ea]/96 backdrop-blur-2xl transition-opacity duration-300 xl:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex h-full flex-col justify-center gap-1 overflow-y-auto px-8 py-24">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-[#071009]/10 py-4 text-2xl font-semibold text-[#071009]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/about"
            onClick={() => setOpen(false)}
            className="border-b border-[#071009]/10 py-4 text-2xl font-semibold text-[#071009]/60"
          >
            About
          </Link>
        </div>
      </div>
    </header>
  )
}
