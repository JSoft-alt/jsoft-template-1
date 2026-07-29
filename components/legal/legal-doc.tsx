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
      <article className="relative z-10 px-5 pb-28 md:px-10 md:pb-40 lg:px-14 xl:px-20">
        <div className="max-w-2xl">
          <p className="mb-10 text-sm text-[#071009]/40">
            Last updated: {lastUpdated}
          </p>
          <div className="space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold tracking-tight text-[#071009]">
                  {section.heading}
                </h2>
                {section.placeholder ? (
                  <div className="mt-4 rounded-xl border border-dashed border-[#102818]/20 bg-[#ffe779]/20 px-4 py-3 text-sm leading-relaxed text-[#071009]/75">
                    <span className="font-semibold text-[#071009]">
                      [PLACEHOLDER — customize for your product]
                    </span>{" "}
                    {section.body}
                  </div>
                ) : (
                  <p className="mt-4 text-base leading-relaxed text-[#071009]/60">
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
