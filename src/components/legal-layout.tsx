import type { ReactNode } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"
import { LangSwitch } from "@/components/lang-switch"
import { SiteFooter } from "@/components/site-footer"
import { SITE } from "@/config"
import { useI18n } from "@/i18n"
import { useDocked } from "@/lib/use-docked"
import { cn } from "@/lib/utils"

export function LegalLayout({ children }: { children: ReactNode }) {
  const { t } = useI18n()
  const docked = useDocked()

  return (
    <div className="min-h-svh bg-white text-neutral-950">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-black focus:px-4 focus:py-2.5 focus:text-sm focus:text-white"
      >
        {t.common.skipToContent}
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "pointer-events-auto mx-auto border-solid transition-all duration-300 ease-out motion-reduce:transition-none",
            docked
              ? "mt-3 w-[calc(100%-1.5rem)] max-w-sm rounded-full border border-neutral-200 bg-white/85 shadow-lg shadow-black/5 backdrop-blur-xl"
              : "w-full max-w-[100vw] rounded-none border-b border-neutral-200 bg-white/90 backdrop-blur-md"
          )}
        >
          <div
            className={cn(
              "mx-auto flex w-full max-w-360 items-center justify-between gap-3 transition-[padding,gap] duration-300 ease-out motion-reduce:transition-none",
              docked ? "px-4 py-2" : "px-5 py-3.5 sm:px-8 lg:px-16"
            )}
          >
            <Link
              to="/"
              aria-label={t.common.brandAria}
              className={cn(
                "shrink-0 leading-none font-semibold tracking-[-0.04em] transition-[font-size] duration-300 ease-out motion-reduce:transition-none",
                docked ? "text-xl" : "text-[1.6rem]"
              )}
            >
              {SITE.name}
              <span className="text-neutral-400">.</span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-4">
              <Link
                to="/"
                aria-label={t.legal.back}
                className="inline-flex size-11 shrink-0 items-center justify-center gap-2 text-sm text-neutral-600 underline-offset-4 transition-colors hover:text-black hover:underline sm:w-auto"
              >
                <ArrowLeft className="size-4" />
                <span className="hidden sm:inline">{t.legal.back}</span>
              </Link>
              <LangSwitch />
            </div>
          </div>
        </div>
      </header>

      <div aria-hidden="true" className="h-[73px]" />

      <main id="konten" className="shell py-12 sm:py-16 lg:py-20">
        {children}
      </main>

      <SiteFooter linkToLanding />
    </div>
  )
}
