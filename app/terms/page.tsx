import type { Metadata } from "next"

import { LegalDoc } from "@/components/legal/legal-doc"

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for the Galaxy Home concept site.",
}

export default function TermsPage() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Terms"
      description="Galaxy Home is a speculative product demonstration designed by JSoft. It is not a real real-estate or housing service."
      lastUpdated="July 28, 2026"
      sections={[
        {
          heading: "Concept product",
          body: "Worlds, homes, and journals are fictional places for exploring interface design. No real property is listed or sold.",
        },
        {
          heading: "Images",
          body: "Photography is loaded from Unsplash under their license terms. Treatments (gradients, overlays) are applied in the product UI.",
        },
        {
          heading: "Full terms",
          body: "Add commercial terms if this concept is productized.",
          placeholder: true,
        },
      ]}
    />
  )
}
