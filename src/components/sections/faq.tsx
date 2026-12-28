import { Plus } from "lucide-react"
import { SectionMeta } from "@/components/section-meta"
import { useI18n } from "@/i18n"

export function Faq() {
  const { t } = useI18n()
  const f = t.faq

  return (
    <section
      id="faq"
      className="border-y border-neutral-200 bg-stone-50 py-20 sm:py-28"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionMeta label={f.label} index="08 / 09" />
          <h2
            className="mt-10 text-4xl leading-[0.95] font-semibold tracking-[-0.035em] sm:text-5xl"
            data-reveal=""
          >
            {f.titleLead}{" "}
            <span className="block font-serif text-[1.08em] font-normal tracking-[-0.01em] italic">
              {f.titleAccent}
            </span>
          </h2>
        </div>

        <div className="lg:col-span-7" data-reveal="">
          {f.items.map((item) => (
            <details
              key={item.question}
              name="faq"
              className="group border-b border-neutral-300 last:border-none"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.question}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 transition-transform duration-300 group-open:rotate-45">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
