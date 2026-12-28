import { SectionMeta } from "@/components/section-meta"
import { useI18n } from "@/i18n"

export function Privacy() {
  const { t } = useI18n()
  const p = t.privacy

  return (
    <section id="privasi" className="bg-neutral-950 py-20 text-white sm:py-28">
      <div className="shell">
        <SectionMeta label={p.label} index="06 / 09" dark />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2
              className="text-5xl leading-[0.9] font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl"
              data-reveal=""
            >
              {p.titleLead}
              <span className="block font-serif text-[1.08em] font-normal tracking-[-0.01em] italic">
                {p.titleAccent}
              </span>
            </h2>
            <p
              className="mt-8 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg"
              data-reveal=""
            >
              {p.description}
            </p>
            <p
              className="mt-10 inline-flex items-center gap-3 border border-neutral-800 px-4 py-2.5 text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase"
              data-reveal=""
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-white"
              />
              {p.stamp}
            </p>
          </div>

          <ul className="flex flex-col self-end lg:col-span-5" data-reveal="">
            {p.points.map((point, index) => (
              <li
                key={point}
                className="flex items-baseline gap-5 border-t border-neutral-800 py-6 last:border-b"
              >
                <span className="font-serif text-2xl leading-none text-neutral-500 italic">
                  0{index + 1}
                </span>
                <span className="text-lg font-medium tracking-tight">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
