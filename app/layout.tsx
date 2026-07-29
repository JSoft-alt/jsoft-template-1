import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { SiteShell } from "@/components/site-shell"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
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
      className={cn("dark antialiased", geist.variable, geistMono.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-svh w-full max-w-none overflow-x-hidden bg-background font-sans text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
