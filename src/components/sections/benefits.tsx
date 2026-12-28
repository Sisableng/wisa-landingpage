import { SectionMeta } from "@/components/section-meta"
import { useI18n } from "@/i18n"
import { cn } from "@/lib/utils"

export function Benefits() {
  const { t } = useI18n()

  return (
    <section id="kenapa-wisa" className="bg-neutral-950 text-white">
      <div className="shell py-14 sm:py-20">
        <SectionMeta label={t.benefits.label} index="02 / 09" dark />
        <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0">
          {t.benefits.items.map((item, index) => (
            <li
              key={item.title}
              data-reveal=""
              style={{ transitionDelay: `${index * 90}ms` }}
              className={cn(
                "flex flex-col gap-3",
                index > 0 &&
                  "border-t border-neutral-800 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-8",
                index < 2 && "md:pr-8"
              )}
            >
              <span className="font-serif text-2xl leading-none text-neutral-500 italic">
                0{index + 1}
              </span>
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {item.title}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
