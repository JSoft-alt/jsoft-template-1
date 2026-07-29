import type { Metadata } from "next"

import { LegalDoc } from "@/components/legal/legal-doc"

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy notes for the Galaxy Home concept site.",
}

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Privacy"
      description="Galaxy Home is a concept product. Saves, drafts, and forms stay in your browser unless a future version connects a backend."
      lastUpdated="July 28, 2026"
      sections={[
        {
          heading: "What this site stores",
          body: "Interactive state (saved worlds, draft homes, toggles) is held in the current session in your browser. Charts and sample logs use demo data.",
        },
        {
          heading: "Contact forms",
          body: "If a contact form appears, it validates locally and does not transmit data in this concept build.",
        },
        {
          heading: "Production privacy",
          body: "Replace this page with a full policy before any real user accounts or network collection.",
          placeholder: true,
        },
      ]}
    />
  )
}
