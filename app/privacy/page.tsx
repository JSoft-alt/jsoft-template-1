import type { Metadata } from "next"

import { LegalDoc } from "@/components/legal/legal-doc"

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy policy template for the JSoft landing-page demo.",
}

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Privacy policy"
      description="A readable template privacy page. Replace every marked placeholder with counsel-approved language before shipping a real product."
      lastUpdated="July 26, 2026"
      sections={[
        {
          heading: "Overview",
          body: "This site is a demonstration template for JSoft. The waitlist form does not transmit or store personal data. Browser-only validation and success states are simulated for design review.",
        },
        {
          heading: "Information we collect",
          body: "Describe categories of personal data you collect (account, contact, usage, device). This template collects none via the demo waitlist.",
          placeholder: true,
        },
        {
          heading: "How we use information",
          body: "Explain purposes such as providing the service, communications, security, and analytics — and the legal bases if applicable in your jurisdictions.",
          placeholder: true,
        },
        {
          heading: "Sharing and processors",
          body: "List third parties (hosting, analytics, email) and the safeguards you apply when sharing data.",
          placeholder: true,
        },
        {
          heading: "Retention",
          body: "State how long each category of data is retained and the criteria used to determine retention periods.",
          placeholder: true,
        },
        {
          heading: "Your rights",
          body: "Document access, correction, deletion, portability, and opt-out rights available to users in your markets, plus how to exercise them.",
          placeholder: true,
        },
        {
          heading: "Contact",
          body: "Provide a privacy contact email and mailing address for privacy inquiries and data subject requests.",
          placeholder: true,
        },
      ]}
    />
  )
}
