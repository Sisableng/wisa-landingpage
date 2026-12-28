import {
  ArrowDown,
  ArrowRight,
  Check,
  HardDrive,
  RefreshCw,
  WifiOff,
} from "lucide-react"
import { DashboardMockup } from "@/components/mockups"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n"

const trustIcons = [WifiOff, HardDrive, RefreshCw]

export function Hero() {
  const { t } = useI18n()
  const h = t.hero

  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-stone-50"
    >
      <div className="shell grid gap-14 pt-12 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pt-24 lg:pb-24">
        <div className="flex flex-col items-start justify-center lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex h-8 items-center rounded-full border border-neutral-300 bg-white px-3 text-[11px] font-medium tracking-[0.16em] uppercase">
              {h.badge}
            </span>
            <span className="text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
              01 / 09
            </span>
          </div>

          <h1
            id="hero-title"
            className="mt-8 text-[clamp(3.1rem,8.6vw,7.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-balance"
          >
            {h.titleLead}
            <span className="mt-2 block font-serif text-[1.05em] leading-[0.95] font-normal tracking-[-0.02em] italic">
              {h.titleAccent}
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            {h.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<a href="#unduh" />}
              className="h-12 rounded-full bg-black px-7 text-sm font-medium text-white hover:bg-neutral-800"
            >
              {t.common.downloadCta}
              <ArrowDown className="transition-transform group-hover/button:translate-y-0.5" />
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#fitur" />}
              variant="outline"
              className="h-12 rounded-full border-black bg-transparent px-7 text-sm font-medium text-black hover:bg-black hover:text-white"
            >
              {h.secondaryCta}
              <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600">
            {h.trust.map((item, index) => {
              const Icon = trustIcons[index] ?? Check
              return (
                <li key={item} className="flex items-center gap-2">
                  <Icon className="size-4 text-black" />
                  {item}
                </li>
              )
            })}
          </ul>
        </div>

        <div className="relative lg:col-span-5" data-reveal="">
          <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute top-10 right-0 bottom-0 hidden w-[76%] bg-neutral-950 sm:block"
            />
            <span
              aria-hidden="true"
              className="absolute top-16 right-5 hidden text-[10px] font-medium tracking-[0.3em] text-neutral-400 uppercase [writing-mode:vertical-rl] sm:block"
            >
              {h.panelCaption}
            </span>
            <div className="relative flex justify-center pt-2 sm:justify-start sm:pt-6 sm:pl-4">
              <DashboardMockup className="max-w-[280px] rotate-[-2.5deg] sm:max-w-[300px]" />
            </div>
            <div className="absolute right-0 bottom-8 hidden items-center gap-3 border border-neutral-950 bg-white px-4 py-3 sm:flex">
              <span
                aria-hidden="true"
                className="block size-2.5 rounded-full bg-neutral-950"
              />
              <span>
                <span className="block text-lg leading-none font-semibold tracking-tight">
                  {h.statValue}
                </span>
                <span className="mt-1 block text-[10px] tracking-[0.12em] text-neutral-500 uppercase">
                  {h.statLabel}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
