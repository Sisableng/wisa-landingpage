import {
  CalendarDays,
  FileJson,
  HandCoins,
  Palette,
  ScanLine,
  Users,
} from "lucide-react"
import { SectionMeta } from "@/components/section-meta"
import { useI18n } from "@/i18n"

const icons = [ScanLine, HandCoins, Users, CalendarDays, Palette, FileJson]

export function MoreFeatures() {
  const { t } = useI18n()
  const m = t.moreFeatures

  return (
    <section id="fitur-lainnya" className="bg-background py-16 sm:py-20">
      <div className="shell">
        <SectionMeta label={m.label} index="05 / 09" />
        <ul
          className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
          data-reveal=""
        >
          {m.items.map((item, index) => {
            const Icon = icons[index] ?? ScanLine
            return (
              <li
                key={item}
                className="flex items-center gap-4 border-b border-neutral-200 py-5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-neutral-200">
                  <Icon className="size-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm leading-snug font-medium">{item}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
