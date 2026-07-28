import type { Metadata } from "next"

import { LegalDoc } from "@/components/legal/legal-doc"

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use template for the JSoft landing-page demo.",
}

export default function TermsPage() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Terms of use"
      description="A readable template terms page. Replace every marked placeholder with counsel-approved language before shipping a real product."
      lastUpdated="July 26, 2026"
      sections={[
        {
          heading: "Acceptance",
          body: "By accessing this demonstration site you agree to these template terms for evaluation purposes only. This is not an offer of a commercial service.",
        },
        {
          heading: "The service",
          body: "Describe the product, who may use it, account requirements, and any eligibility restrictions for your real offering.",
          placeholder: true,
        },
        {
          heading: "Demo and template notice",
          body: "JSoft waitlist interactions on this site are simulated. No contractual relationship is formed by submitting the demo form, and no data is transmitted to JSoft servers from this template.",
        },
        {
          heading: "Acceptable use",
          body: "Define prohibited conduct, abuse, reverse engineering limits, and any fair-use expectations for your platform.",
          placeholder: true,
        },
        {
          heading: "Intellectual property",
          body: "State ownership of software, branding, and content, and the license (if any) granted to users.",
          placeholder: true,
        },
        {
          heading: "Disclaimers and liability",
          body: "Include warranty disclaimers, limitation of liability, and indemnity language appropriate to your jurisdiction and product risk.",
          placeholder: true,
        },
        {
          heading: "Governing law",
          body: "Specify governing law, venue, and dispute resolution process (arbitration, courts, etc.).",
          placeholder: true,
        },
        {
          heading: "Contact",
          body: "Provide a legal contact email for terms-related questions.",
          placeholder: true,
        },
      ]}
    />
  )
}
