import { PageHero } from "@/components/page-hero"

type Section = {
  heading: string
  body: string
  placeholder?: boolean
}

type LegalDocProps = {
  eyebrow: string
  title: string
  description: string
  sections: Section[]
  lastUpdated: string
}

export function LegalDoc({
  eyebrow,
  title,
  description,
  sections,
  lastUpdated,
}: LegalDocProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <article className="relative z-10 px-5 pb-28 md:px-8 md:pb-40">
        <div className="mx-auto max-w-2xl">
          <p className="mb-10 text-sm text-white/35">
            Last updated: {lastUpdated}
          </p>
          <div className="space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-medium tracking-tight text-white">
                  {section.heading}
                </h2>
                {section.placeholder ? (
                  <div className="mt-4 rounded-xl border border-dashed border-amber-200/25 bg-amber-400/[0.05] px-4 py-3 text-sm leading-relaxed text-amber-50/75">
                    <span className="font-medium text-amber-50/90">
                      [PLACEHOLDER — customize for your product]
                    </span>{" "}
                    {section.body}
                  </div>
                ) : (
                  <p className="mt-4 text-base leading-relaxed text-white/55">
                    {section.body}
                  </p>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>
    </>
  )
}
