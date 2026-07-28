import { Atmosphere } from "@/components/landing/atmosphere"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteNav } from "@/components/landing/site-nav"

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full max-w-full overflow-x-hidden">
      <Atmosphere />
      <SiteNav />
      <main className="relative z-10 min-h-svh">{children}</main>
      <SiteFooter />
    </div>
  )
}
