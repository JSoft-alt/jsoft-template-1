import type { Metadata } from "next"

import { LegalDoc } from "@/components/legal/legal-doc"

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy notes for Water Atlas.",
}

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Privacy"
      description="Water Atlas is an educational demo. Interactive diagrams keep state in your browser. No water-utility accounts are collected here."
      lastUpdated="July 28, 2026"
      sections={[
        {
          heading: "Analytics and forms",
          body: "This concept build does not implement account signup. Library search and diagram state are local to the session.",
        },
        {
          heading: "External links",
          body: "Citations open agency websites that have their own privacy policies.",
        },
        {
          heading: "Production policy",
          body: "Replace with a full privacy policy if analytics or accounts are added.",
          placeholder: true,
        },
      ]}
    />
  )
}
