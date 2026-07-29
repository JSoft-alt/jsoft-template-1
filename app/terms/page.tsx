import type { Metadata } from "next"

import { LegalDoc } from "@/components/legal/legal-doc"

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for Water Atlas.",
}

export default function TermsPage() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Terms"
      description="Water Atlas is an educational demonstration by JSoft. It is not an official government publication."
      lastUpdated="July 28, 2026"
      sections={[
        {
          heading: "Educational use",
          body: "Content summarizes public scientific and agency materials. Always verify figures on the linked primary pages.",
        },
        {
          heading: "Images",
          body: "Photographs are from Unsplash under their license. Diagrams are original to this project.",
        },
        {
          heading: "Full terms",
          body: "Add commercial terms if this project is productized.",
          placeholder: true,
        },
      ]}
    />
  )
}
