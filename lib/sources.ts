/**
 * Authoritative source registry for Water Atlas.
 * Every factual claim in the UI should map to one of these entries.
 */
export type Source = {
  id: string
  org: string
  title: string
  url: string
  accessed: string
}

export const sources: Source[] = [
  {
    id: "usgs-water-cycle",
    org: "USGS",
    title: "The Water Cycle",
    url: "https://www.usgs.gov/special-topics/water-science-school/science/water-cycle",
    accessed: "2026-07-28",
  },
  {
    id: "usgs-how-much",
    org: "USGS",
    title: "How Much Water is There on Earth?",
    url: "https://www.usgs.gov/special-topics/water-science-school/science/how-much-water-there-earth",
    accessed: "2026-07-28",
  },
  {
    id: "usgs-groundwater",
    org: "USGS",
    title: "Groundwater",
    url: "https://www.usgs.gov/special-topics/water-science-school/science/groundwater-what-groundwater",
    accessed: "2026-07-28",
  },
  {
    id: "noaa-ocean-coverage",
    org: "NOAA",
    title: "How much of the ocean have we explored?",
    url: "https://oceanservice.noaa.gov/facts/exploration.html",
    accessed: "2026-07-28",
  },
  {
    id: "noaa-currents",
    org: "NOAA",
    title: "Ocean currents and climate",
    url: "https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-currents",
    accessed: "2026-07-28",
  },
  {
    id: "noaa-salinity",
    org: "NOAA",
    title: "Why is the ocean salty?",
    url: "https://oceanservice.noaa.gov/facts/whysalty.html",
    accessed: "2026-07-28",
  },
  {
    id: "noaa-tides",
    org: "NOAA",
    title: "What causes tides?",
    url: "https://oceanservice.noaa.gov/facts/tides.html",
    accessed: "2026-07-28",
  },
  {
    id: "nasa-water-cycle",
    org: "NASA",
    title: "The Water Cycle",
    url: "https://science.nasa.gov/earth/earth-atmosphere/the-water-cycle/",
    accessed: "2026-07-28",
  },
  {
    id: "nasa-sea-level",
    org: "NASA",
    title: "Sea Level",
    url: "https://climate.nasa.gov/vital-signs/sea-level/",
    accessed: "2026-07-28",
  },
  {
    id: "nasa-ocean-heat",
    org: "NASA",
    title: "Ocean Heat Content",
    url: "https://climate.nasa.gov/vital-signs/ocean-heat/",
    accessed: "2026-07-28",
  },
  {
    id: "epa-water-cycle",
    org: "EPA",
    title: "The Water Cycle & Climate Change",
    url: "https://www.epa.gov/climatechange-science/causes-climate-change",
    accessed: "2026-07-28",
  },
  {
    id: "epa-drinking",
    org: "EPA",
    title: "Drinking Water",
    url: "https://www.epa.gov/ground-water-and-drinking-water",
    accessed: "2026-07-28",
  },
  {
    id: "who-drinking",
    org: "WHO",
    title: "Drinking-water fact sheet",
    url: "https://www.who.int/news-room/fact-sheets/detail/drinking-water",
    accessed: "2026-07-28",
  },
  {
    id: "who-sanitation",
    org: "WHO",
    title: "Sanitation fact sheet",
    url: "https://www.who.int/news-room/fact-sheets/detail/sanitation",
    accessed: "2026-07-28",
  },
  {
    id: "unesco-wwap",
    org: "UNESCO",
    title: "UN World Water Assessment Programme",
    url: "https://www.unesco.org/en/wwap",
    accessed: "2026-07-28",
  },
  {
    id: "usgs-rivers",
    org: "USGS",
    title: "Rivers and Streams",
    url: "https://www.usgs.gov/special-topics/water-science-school/science/rivers-streams-and-creeks",
    accessed: "2026-07-28",
  },
  {
    id: "usgs-glaciers",
    org: "USGS",
    title: "Glaciers and Icecaps",
    url: "https://www.usgs.gov/special-topics/water-science-school/science/glaciers-and-icecaps",
    accessed: "2026-07-28",
  },
  {
    id: "noaa-drought",
    org: "NOAA",
    title: "Drought",
    url: "https://www.drought.gov/",
    accessed: "2026-07-28",
  },
]

export function getSource(id: string) {
  return sources.find((s) => s.id === id)
}

export type GlossaryEntry = {
  id: string
  term: string
  definition: string
  tags: string[]
  sourceIds: string[]
  href?: string
}

export const glossary: GlossaryEntry[] = [
  {
    id: "evaporation",
    term: "Evaporation",
    definition:
      "The process by which liquid water becomes water vapor and enters the atmosphere.",
    tags: ["cycle", "atmosphere"],
    sourceIds: ["usgs-water-cycle", "nasa-water-cycle"],
    href: "/cycle",
  },
  {
    id: "condensation",
    term: "Condensation",
    definition:
      "The process by which water vapor cools and changes into liquid water droplets, forming clouds.",
    tags: ["cycle", "atmosphere"],
    sourceIds: ["usgs-water-cycle"],
    href: "/cycle",
  },
  {
    id: "precipitation",
    term: "Precipitation",
    definition:
      "Water released from clouds as rain, snow, sleet, or hail that falls to Earth's surface.",
    tags: ["cycle", "atmosphere"],
    sourceIds: ["usgs-water-cycle"],
    href: "/cycle",
  },
  {
    id: "infiltration",
    term: "Infiltration",
    definition:
      "The movement of water from the land surface into the soil.",
    tags: ["cycle", "freshwater"],
    sourceIds: ["usgs-water-cycle", "usgs-groundwater"],
    href: "/freshwater",
  },
  {
    id: "runoff",
    term: "Runoff",
    definition:
      "Water that flows over the land surface toward streams, rivers, lakes, or the ocean.",
    tags: ["cycle", "freshwater"],
    sourceIds: ["usgs-water-cycle"],
    href: "/cycle",
  },
  {
    id: "groundwater",
    term: "Groundwater",
    definition:
      "Water stored in the pore spaces of soil and rock beneath Earth's surface.",
    tags: ["freshwater", "cycle"],
    sourceIds: ["usgs-groundwater"],
    href: "/freshwater",
  },
  {
    id: "aquifer",
    term: "Aquifer",
    definition:
      "A geologic formation that can store and transmit usable amounts of groundwater.",
    tags: ["freshwater"],
    sourceIds: ["usgs-groundwater"],
    href: "/freshwater",
  },
  {
    id: "watershed",
    term: "Watershed",
    definition:
      "An area of land that drains all precipitation and runoff to a common outlet such as a river, lake, or ocean.",
    tags: ["freshwater"],
    sourceIds: ["usgs-rivers"],
    href: "/freshwater",
  },
  {
    id: "salinity",
    term: "Salinity",
    definition:
      "The concentration of dissolved salts in water, commonly reported for seawater.",
    tags: ["oceans"],
    sourceIds: ["noaa-salinity"],
    href: "/oceans",
  },
  {
    id: "thermohaline",
    term: "Thermohaline circulation",
    definition:
      "Large-scale ocean circulation driven by differences in water density caused by temperature and salinity.",
    tags: ["oceans", "climate"],
    sourceIds: ["noaa-currents"],
    href: "/oceans",
  },
  {
    id: "sea-level",
    term: "Sea level",
    definition:
      "The average height of the ocean's surface, measured relative to a reference and monitored over time by satellites and tide gauges.",
    tags: ["climate", "oceans"],
    sourceIds: ["nasa-sea-level"],
    href: "/climate",
  },
  {
    id: "surface-tension",
    term: "Surface tension",
    definition:
      "A property of liquid water arising from cohesive forces among molecules at the surface.",
    tags: ["science"],
    sourceIds: ["usgs-water-cycle"],
    href: "/science",
  },
]
