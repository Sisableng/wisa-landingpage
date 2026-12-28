import {
  ChartColumn,
  ChartPie,
  Check,
  ReceiptText,
  ShieldCheck,
  Target,
  Wallet,
} from "lucide-react"
import { ReportBars } from "@/components/mockups"
import { SectionMeta } from "@/components/section-meta"
import { useI18n } from "@/i18n"
import { formatMoney } from "@/lib/format"
import { cn } from "@/lib/utils"

const icons = [ReceiptText, Wallet, ChartPie, Target, ChartColumn, ShieldCheck]

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-12",
]

export function Features() {
  const { t, locale } = useI18n()
  const f = t.features
  const dashboard = t.mockups.dashboard
  const budget = t.mockups.budget
  const budgetPct = Math.round((budget.spent / budget.limit) * 100)
  const goal = t.mockups.goals.items[0]
  const goalPct = Math.round((goal.saved / goal.target) * 100)

  return (
    <section id="fitur" className="bg-background py-20 sm:py-28">
      <div className="shell">
        <SectionMeta label={f.label} index="03 / 09" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            className="text-4xl leading-[0.95] font-semibold tracking-[-0.035em] sm:text-5xl lg:col-span-7 lg:text-6xl"
            data-reveal=""
          >
            {f.titleLead}
            <span className="block font-serif text-[1.08em] leading-[0.95] font-normal tracking-[-0.01em] italic">
              {f.titleAccent}
            </span>
          </h2>
          <p
            className="max-w-sm text-base leading-relaxed text-neutral-600 lg:col-span-5 lg:justify-self-end"
            data-reveal=""
          >
            {f.description}
          </p>
        </div>

        <div
          className="mt-12 grid gap-px border border-neutral-200 bg-neutral-200 sm:mt-16 lg:grid-cols-12"
          data-reveal=""
        >
          {f.items.map((item, index) => {
            const Icon = icons[index] ?? ReceiptText
            return (
              <article
                key={item.title}
                className={cn(
                  "flex flex-col bg-white p-6 sm:p-8 lg:p-10",
                  spans[index]
                )}
              >
                <div
                  className={cn(
                    "flex h-full flex-col",
                    index === 5 &&
                      "gap-6 lg:flex-row lg:items-end lg:justify-between"
                  )}
                >
                  <div className={cn(index === 5 && "max-w-2xl")}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex size-10 items-center justify-center rounded-full border border-neutral-200">
                        <Icon className="size-4" strokeWidth={1.75} />
                      </span>
                      <span className="font-serif text-3xl leading-none text-neutral-300 italic">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>

                  {index === 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {f.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  )}

                  {index === 1 && (
                    <ul className="mt-6 divide-y divide-neutral-100 border-t border-neutral-200">
                      {dashboard.wallets.map((wallet) => (
                        <li
                          key={wallet.name}
                          className="flex items-center justify-between gap-4 py-2.5 text-sm"
                        >
                          <span className="flex items-center gap-2.5 font-medium">
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-neutral-950"
                            />
                            {wallet.name}
                          </span>
                          <span className="text-neutral-600 tabular-nums">
                            {formatMoney(wallet.amount, locale)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {index === 2 && (
                    <div className="mt-6">
                      <div className="flex items-baseline justify-between gap-4 text-xs">
                        <span className="font-medium">{budget.label}</span>
                        <span className="text-neutral-500 tabular-nums">
                          {budgetPct}%
                        </span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-neutral-200">
                        <div
                          className="h-full rounded-full bg-neutral-950"
                          style={{ width: `${budgetPct}%` }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-neutral-500 tabular-nums">
                        {formatMoney(budget.spent, locale)} /{" "}
                        {formatMoney(budget.limit, locale)}
                      </p>
                    </div>
                  )}

                  {index === 3 && (
                    <div className="mt-6 flex items-center gap-4">
                      <div
                        className="relative flex size-20 shrink-0 items-center justify-center rounded-full"
                        style={{
                          background: `conic-gradient(#0a0a0a ${goalPct}%, #e5e5e5 0)`,
                        }}
                      >
                        <div className="flex size-[3.75rem] items-center justify-center rounded-full bg-white text-sm font-semibold tabular-nums">
                          {goalPct}%
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{goal.name}</p>
                        <p className="mt-1 text-xs text-neutral-500 tabular-nums">
                          {formatMoney(goal.saved, locale)} /{" "}
                          {formatMoney(goal.target, locale)}
                        </p>
                      </div>
                    </div>
                  )}

                  {index === 4 && (
                    <div className="mt-6">
                      <ReportBars />
                    </div>
                  )}

                  {index === 5 && (
                    <ul className="flex flex-wrap gap-2 lg:justify-end">
                      {f.securePoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2 rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium"
                        >
                          <Check className="size-3.5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
