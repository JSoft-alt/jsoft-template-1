import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { SiteShell } from "@/components/site-shell"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "500", "600", "700"],
  variable: "--font-jakarta",
})

export const metadata: Metadata = {
  title: {
    default: "Water Atlas · by JSoft",
    template: "%s · Water Atlas",
  },
  description:
    "Water Atlas is an educational multi-page guide to the water cycle, oceans, freshwater, climate, people, and the science of water—with cited sources.",
  openGraph: {
    title: "Water Atlas · by JSoft",
    description:
      "An editorial atlas of Earth’s water systems with interactive diagrams and primary-source citations.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(jakarta.variable, "antialiased")}
      suppressHydrationWarning
    >
      <body className="min-h-svh w-full max-w-none overflow-x-hidden bg-[#102818] font-sans text-[#071009]">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
