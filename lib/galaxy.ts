export type Climate = "aurora" | "dusk" | "void" | "starlit" | "nebula"

export type HomeWorld = {
  slug: string
  name: string
  region: string
  climate: Climate
  elevation: string
  dwellers: string
  blurb: string
  story: string
  traits: string[]
  /** Unsplash (images.unsplash.com) — free-to-use photography */
  image: string
  imageAlt: string
  accent: string
}

export const CLIMATES: { id: "all" | Climate; label: string }[] = [
  { id: "all", label: "All climates" },
  { id: "aurora", label: "Aurora" },
  { id: "dusk", label: "Dusk" },
  { id: "void", label: "Deep void" },
  { id: "starlit", label: "Starlit" },
  { id: "nebula", label: "Nebula" },
]

export const worlds: HomeWorld[] = [
  {
    slug: "solstice-ledge",
    name: "Solstice Ledge",
    region: "Northern Arc",
    climate: "aurora",
    elevation: "41 km",
    dwellers: "12 quiet neighbors",
    blurb: "A narrow terrace above a slow green aurora. Best for long winters of reading.",
    story:
      "Wind here is soft and constant. The ledge faces the aurora so mornings arrive as color before light. Interiors stay warm stone and timber; the sky does the rest.",
    traits: ["Aurora view", "Timber shell", "Low wind noise"],
    image:
      "https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Green aurora over a dark mountain ridge",
    accent: "#67e8f9",
  },
  {
    slug: "ember-spire",
    name: "Ember Spire",
    region: "Dusk Belt",
    climate: "dusk",
    elevation: "28 km",
    dwellers: "8 neighbors",
    blurb: "Coral light at the horizon all afternoon. For people who keep evening hours.",
    story:
      "The spire sits where day never fully ends. Glass is amber-tinted; balconies face the long sunset. Quiet enough for sleep with the drapes half open.",
    traits: ["Long dusk", "Amber glass", "Two balconies"],
    image:
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Starry night sky above a dark horizon",
    accent: "#fb7185",
  },
  {
    slug: "quiet-well",
    name: "Quiet Well",
    region: "Inner Void",
    climate: "void",
    elevation: "62 km",
    dwellers: "3 neighbors",
    blurb: "Almost no light pollution. A deep well of black sky for observing.",
    story:
      "Neighbors are far. The well is a circular home with a open roof hatch. You come for silence and stars, not company.",
    traits: ["Dark sky", "Observation hatch", "Sparse neighbors"],
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Deep space with stars and nebula dust",
    accent: "#a78bfa",
  },
  {
    slug: "lantern-meadow",
    name: "Lantern Meadow",
    region: "Starlit Plains",
    climate: "starlit",
    elevation: "19 km",
    dwellers: "24 neighbors",
    blurb: "Soft ground lights and a wide shared path. Easy to host, easy to leave alone.",
    story:
      "Meadow homes float low. Paths glow at night like lanterns. Families and solo dwellers mix without crowding.",
    traits: ["Shared path", "Soft lighting", "Larger community"],
    image:
      "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Milky Way over a dark landscape",
    accent: "#fde68a",
  },
  {
    slug: "violet-harbor",
    name: "Violet Harbor",
    region: "Nebula Coast",
    climate: "nebula",
    elevation: "33 km",
    dwellers: "16 neighbors",
    blurb: "Cloud banks of color drift past the windows. A harbor for slow travel.",
    story:
      "Docks hold small craft for drifting between clouds. Interiors are cool plaster; the outdoor rail is the main room.",
    traits: ["Cloud docks", "Cool plaster", "Travel-friendly"],
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Purple and blue nebula in deep space",
    accent: "#c4b5fd",
  },
  {
    slug: "north-glass",
    name: "North Glass",
    region: "Northern Arc",
    climate: "aurora",
    elevation: "37 km",
    dwellers: "9 neighbors",
    blurb: "A full glass prow into the aurora. Minimal furniture, maximal sky.",
    story:
      "Almost everything is transparent or pale wood. You live half outside without the cold.",
    traits: ["Glass prow", "Minimal rooms", "Aurora-facing"],
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Earth from space with blue atmosphere",
    accent: "#22d3ee",
  },
]

export const journalPosts = [
  {
    slug: "how-to-read-the-wind-up-here",
    title: "How to read the wind up here",
    excerpt:
      "Gust maps look abstract until you stand on a ledge. A short guide to the colors on your rail display.",
    date: "12 Mar 2026",
    read: "6 min",
    image:
      "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Star field in deep blue sky",
  },
  {
    slug: "packing-light-for-a-void-winter",
    title: "Packing light for a void winter",
    excerpt:
      "You need less furniture than you think. What people actually keep after three months in the Inner Void.",
    date: "28 Feb 2026",
    read: "8 min",
    image:
      "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Galaxy spiral in space",
  },
  {
    slug: "neighbors-without-noise",
    title: "Neighbors without noise",
    excerpt:
      "Distance rules, path etiquette, and when to leave a lantern on for someone arriving late.",
    date: "4 Feb 2026",
    read: "5 min",
    image:
      "https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Night sky with stars over silhouettes",
  },
]

export function getWorld(slug: string) {
  return worlds.find((w) => w.slug === slug)
}

export function getRelatedWorlds(slug: string, n = 3) {
  const w = getWorld(slug)
  if (!w) return worlds.slice(0, n)
  return worlds
    .filter((x) => x.slug !== slug)
    .sort((a, b) =>
      a.climate === w.climate && b.climate !== w.climate
        ? -1
        : b.climate === w.climate && a.climate !== w.climate
          ? 1
          : 0
    )
    .slice(0, n)
}

export function getJournal(slug: string) {
  return journalPosts.find((p) => p.slug === slug)
}
