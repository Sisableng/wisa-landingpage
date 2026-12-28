import type { ReactNode } from "react"
import {
  ArrowDownLeft,
  ArrowUpRight,
  Briefcase,
  Fuel,
  Utensils,
} from "lucide-react"
import { useI18n } from "@/i18n"
import { formatMoney } from "@/lib/format"
import { cn } from "@/lib/utils"

function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "w-full max-w-[300px] rounded-[2.75rem] border-[10px] border-neutral-950 bg-white",
        className
      )}
    >
      <div className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[2.05rem] bg-white text-neutral-950">
        {children}
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-medium text-neutral-500">
      <span>9:41</span>
      <span className="h-4 w-16 rounded-full bg-neutral-950" />
      <span className="flex items-center gap-1">
        <span className="h-2 w-3 rounded-[2px] bg-neutral-900" />
        <span>100%</span>
      </span>
    </div>
  )
}

export function DashboardMockup({ className }: { className?: string }) {
  const { t, locale } = useI18n()
  const m = t.mockups.dashboard
  const txIcons = [Utensils, Fuel, Briefcase]

  return (
    <PhoneFrame className={className}>
      <StatusBar />
      <div className="flex flex-1 flex-col gap-3 px-4 pt-4 pb-4">
        <div>
          <p className="text-[11px] text-neutral-500">{m.greeting}</p>
          <p className="mt-2 text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase">
            {m.balanceLabel}
          </p>
          <p className="mt-1 text-[24px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
            {formatMoney(m.balance, locale)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-neutral-100 p-2.5">
            <div className="flex items-center gap-1.5 text-[9px] text-neutral-500">
              <ArrowDownLeft className="size-3" />
              {m.incomeLabel}
            </div>
            <p className="mt-1 text-[11px] font-semibold tabular-nums">
              {formatMoney(m.income, locale)}
            </p>
          </div>
          <div className="rounded-xl bg-neutral-100 p-2.5">
            <div className="flex items-center gap-1.5 text-[9px] text-neutral-500">
              <ArrowUpRight className="size-3" />
              {m.expenseLabel}
            </div>
            <p className="mt-1 text-[11px] font-semibold tabular-nums">
              {formatMoney(m.expense, locale)}
            </p>
          </div>
        </div>

        <div>
          <p className="text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase">
            {m.walletsLabel}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {m.wallets.map((wallet, index) => (
              <span
                key={wallet.name}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[10px] font-medium",
                  index === 0
                    ? "bg-neutral-950 text-white"
                    : "border border-neutral-200 text-neutral-600"
                )}
              >
                {wallet.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto">
          <p className="text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase">
            {m.recentLabel}
          </p>
          <ul className="mt-1 divide-y divide-neutral-100">
            {m.transactions.map((tx, index) => {
              const Icon = txIcons[index] ?? Utensils
              return (
                <li key={tx.title} className="flex items-center gap-2 py-2">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100">
                    <Icon className="size-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-medium">
                      {tx.title}
                    </span>
                    <span className="block text-[9px] text-neutral-500">
                      {tx.category}
                    </span>
                  </span>
                  <span className="text-[10px] font-semibold tabular-nums">
                    {tx.amount > 0 ? "+" : "−"}
                    {formatMoney(Math.abs(tx.amount), locale)}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </PhoneFrame>
  )
}

export function OnboardingMockup({ className }: { className?: string }) {
  const { t, locale } = useI18n()
  const m = t.mockups.onboarding

  return (
    <PhoneFrame className={className}>
      <StatusBar />
      <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
        <p className="text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase">
          {m.stepLabel}
        </p>
        <div className="mt-2 flex gap-1">
          <span className="h-1 flex-1 rounded-full bg-neutral-950" />
          <span className="h-1 flex-1 rounded-full bg-neutral-200" />
          <span className="h-1 flex-1 rounded-full bg-neutral-200" />
        </div>
        <h3 className="mt-5 text-[21px] leading-[1.1] font-semibold tracking-[-0.02em]">
          {m.title}
        </h3>
        <div className="mt-5 space-y-3">
          <div>
            <p className="text-[10px] text-neutral-500">{m.nameLabel}</p>
            <div className="mt-1 rounded-xl border border-neutral-950 px-3 py-2.5 text-[12px] font-medium">
              {m.nameValue}
            </div>
          </div>
          <div>
            <p className="text-[10px] text-neutral-500">{m.balanceLabel}</p>
            <div className="mt-1 rounded-xl border border-neutral-200 px-3 py-2.5 text-[12px] font-medium tabular-nums">
              {formatMoney(m.balance, locale)}
            </div>
          </div>
        </div>
        <div className="mt-auto rounded-full bg-neutral-950 py-3 text-center text-[11px] font-medium text-white">
          {m.action}
        </div>
      </div>
    </PhoneFrame>
  )
}

export function TransactionMockup({ className }: { className?: string }) {
  const { t, locale } = useI18n()
  const m = t.mockups.transaction

  return (
    <PhoneFrame className={className}>
      <StatusBar />
      <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
        <h3 className="text-[17px] font-semibold tracking-[-0.02em]">
          {m.title}
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-full bg-neutral-100 p-1 text-[10px] font-medium">
          <span className="rounded-full bg-neutral-950 py-1.5 text-center text-white">
            {m.expense}
          </span>
          <span className="py-1.5 text-center text-neutral-500">
            {m.income}
          </span>
        </div>
        <p className="mt-4 text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase">
          {m.amountLabel}
        </p>
        <p className="mt-1 text-[24px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
          {formatMoney(m.amount, locale)}
        </p>
        <p className="mt-4 text-[10px] text-neutral-500">{m.categoryLabel}</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {m.categories.map((category, index) => (
            <span
              key={category}
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px] font-medium",
                index === 0
                  ? "bg-neutral-950 text-white"
                  : "border border-neutral-200 text-neutral-600"
              )}
            >
              {category}
            </span>
          ))}
        </div>
        <div className="mt-4">
          <p className="text-[10px] text-neutral-500">{m.walletLabel}</p>
          <div className="mt-1 rounded-xl border border-neutral-200 px-3 py-2.5 text-[11px] font-medium">
            {m.walletValue}
          </div>
        </div>
        <div className="mt-auto rounded-full bg-neutral-950 py-3 text-center text-[11px] font-medium text-white">
          {m.save}
        </div>
      </div>
    </PhoneFrame>
  )
}

export function GoalsMockup({ className }: { className?: string }) {
  const { t, locale } = useI18n()
  const m = t.mockups.goals

  return (
    <PhoneFrame className={className}>
      <StatusBar />
      <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
        <h3 className="text-[17px] font-semibold tracking-[-0.02em]">
          {m.title}
        </h3>
        <div className="mt-3 rounded-2xl bg-neutral-950 p-3.5 text-white">
          <p className="text-[9px] tracking-[0.12em] text-neutral-400 uppercase">
            {m.summaryLabel}
          </p>
          <p className="mt-1 text-[18px] font-semibold tracking-[-0.02em] tabular-nums">
            {formatMoney(m.summary, locale)}
          </p>
        </div>
        <ul className="mt-4 space-y-3.5">
          {m.items.map((goal) => {
            const pct = Math.round((goal.saved / goal.target) * 100)
            return (
              <li key={goal.name}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] font-medium">{goal.name}</span>
                  <span className="text-[10px] font-semibold tabular-nums">
                    {pct}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-neutral-200">
                  <div
                    className="h-full rounded-full bg-neutral-950"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-1 text-[9px] text-neutral-500 tabular-nums">
                  {formatMoney(goal.saved, locale)} /{" "}
                  {formatMoney(goal.target, locale)}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </PhoneFrame>
  )
}

export function ReportBars() {
  const { t, locale } = useI18n()
  const m = t.mockups.report
  const max = Math.max(...m.values)

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
            {m.incomeLabel}
          </p>
          <p className="text-sm font-semibold tabular-nums">
            {formatMoney(m.income, locale)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
            {m.expenseLabel}
          </p>
          <p className="text-sm font-semibold tabular-nums">
            {formatMoney(m.expense, locale)}
          </p>
        </div>
      </div>
      <div className="flex h-28 items-end gap-2" aria-hidden="true">
        {m.values.map((value, index) => (
          <div
            key={m.months[index]}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
          >
            <div
              className={cn(
                "w-full",
                index === m.values.length - 1
                  ? "bg-neutral-950"
                  : "bg-neutral-200"
              )}
              style={{ height: `${Math.round((value / max) * 100)}%` }}
            />
            <span className="text-[9px] text-neutral-500">
              {m.months[index]}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
