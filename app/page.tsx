import { BentoSection } from "@/components/landing/bento-section"
import { CapabilitiesMarquee } from "@/components/landing/capabilities-marquee"
import { Hero } from "@/components/landing/hero"
import { HorizontalAccordions } from "@/components/landing/horizontal-accordions"
import { WaitlistSection } from "@/components/landing/waitlist-form"
import { WorkflowStory } from "@/components/landing/workflow-story"

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilitiesMarquee />
      <BentoSection />
      <HorizontalAccordions />
      <WorkflowStory />
      <WaitlistSection />
    </>
  )
}
