import { Atmosphere } from "@/components/landing/atmosphere"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteNav } from "@/components/landing/site-nav"

/** Full-bleed shell — no outer frame, border, or max-width page chrome */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-svh w-full max-w-none overflow-x-hidden">
      <Atmosphere />
      <SiteNav />
      <main className="relative z-10 min-h-svh w-full">{children}</main>
      <SiteFooter />
    </div>
  )
}
