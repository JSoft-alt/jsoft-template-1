import type { Metadata } from "next"
import { Geist, Geist_Mono, Outfit } from "next/font/google"

import "./globals.css"
import { SiteShell } from "@/components/site-shell"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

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
    default: "Galaxy Home · by JSoft",
    template: "%s · Galaxy Home",
  },
  description:
    "Galaxy Home is a calm product for finding and shaping a personal home among sky and space worlds. A concept by JSoft.",
  openGraph: {
    title: "Galaxy Home · by JSoft",
    description:
      "Explore worlds, save homes, read field notes, and draft a room under the stars.",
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
      className={cn(
        "dark antialiased",
        outfit.variable,
        geist.variable,
        geistMono.variable
      )}
      suppressHydrationWarning
    >
      <body className="min-h-svh bg-background font-sans text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
