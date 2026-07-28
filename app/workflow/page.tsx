import type { Metadata } from "next"

import { PageHero } from "@/components/page-hero"
import { WorkflowJourney } from "@/components/workflow/journey"

export const metadata: Metadata = {
  title: "Workflow",
  description:
    "Follow the JSoft journey from idea to plan, build, and ship — a calm, intentional progression.",
}

export default function WorkflowPage() {
  return (
    <>
      <PageHero
        eyebrow="Workflow"
        title="From idea to shipped — without the noise."
        description="A motion-led progression through how teams move from intent to release. Scroll the stages, or jump via the rail. Reduced motion stays fully readable."
      />
      <WorkflowJourney />
    </>
  )
}
