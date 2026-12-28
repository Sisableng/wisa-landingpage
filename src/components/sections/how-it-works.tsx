import {
  GoalsMockup,
  OnboardingMockup,
  TransactionMockup,
} from "@/components/mockups"
import { SectionMeta } from "@/components/section-meta"
import { useI18n } from "@/i18n"
import { cn } from "@/lib/utils"

const mockups = [OnboardingMockup, TransactionMockup, GoalsMockup]
const offsets = ["", "lg:pt-12", "lg:pt-24"]

export function HowItWorks() {
  const { t } = useI18n()
  const section = t.howItWorks

  return (
    <section
      id="cara-kerja"
      className="border-y border-neutral-200 bg-stone-50 py-20 sm:py-28"
    >
      <div className="shell">
        <SectionMeta label={section.label} index="04 / 09" />

        <h2
          className="mt-10 max-w-3xl text-4xl leading-[0.95] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-6xl"
          data-reveal=""
        >
          {section.titleLead}{" "}
          <span className="font-serif text-[1.08em] font-normal tracking-[-0.01em] italic">
            {section.titleAccent}
          </span>
        </h2>

        <ol className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-12">
          {section.steps.map((step, index) => {
            const Mockup = mockups[index] ?? OnboardingMockup
            return (
              <li
                key={step.title}
                data-reveal=""
                style={{ transitionDelay: `${index * 100}ms` }}
                className={cn("flex flex-col", offsets[index])}
              >
                <div className="flex items-baseline gap-4 border-t border-neutral-950 pt-5">
                  <span className="font-serif text-4xl leading-none italic">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl leading-snug font-semibold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {step.description}
                    </p>
                  </div>
                </div>
                <div className="mt-10 flex justify-center">
                  <Mockup className="max-w-[260px]" />
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
