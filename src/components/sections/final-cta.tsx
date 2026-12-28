import { ArrowUpRight } from "lucide-react"
import { SectionMeta } from "@/components/section-meta"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n"

export function FinalCta() {
  const { t } = useI18n()
  const c = t.finalCta

  return (
    <section id="mulai" className="bg-neutral-950 py-24 text-white sm:py-32">
      <div className="shell flex flex-col items-center text-center">
        <SectionMeta
          label={c.label}
          index="09 / 09"
          dark
          className="w-full self-stretch"
        />

        <h2
          className="mt-14 max-w-5xl text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.92] font-semibold tracking-[-0.04em]"
          data-reveal=""
        >
          {c.titleLead}{" "}
          <span className="block font-serif text-[1.06em] font-normal tracking-[-0.01em] italic">
            {c.titleAccent}
          </span>
        </h2>
        <p
          className="mt-8 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg"
          data-reveal=""
        >
          {c.description}
        </p>

        <div className="mt-10" data-reveal="">
          <Button
            nativeButton={false}
            render={<a href="#unduh" />}
            className="h-12 rounded-full bg-white px-8 text-sm font-medium text-black hover:bg-neutral-200"
          >
            {c.cta}
            <ArrowUpRight className="transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
