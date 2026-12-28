import type { ReactNode } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"
import { LangSwitch } from "@/components/lang-switch"
import { SiteFooter } from "@/components/site-footer"
import { SITE } from "@/config"
import { useI18n } from "@/i18n"

export function LegalLayout({ children }: { children: ReactNode }) {
  const { t } = useI18n()

  return (
    <div className="min-h-svh bg-white text-neutral-950">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-black focus:px-4 focus:py-2.5 focus:text-sm focus:text-white"
      >
        {t.common.skipToContent}
      </a>

      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
        <div className="shell flex h-18 items-center justify-between gap-3">
          <Link
            to="/"
            aria-label={t.common.brandAria}
            className="text-[1.6rem] leading-none font-semibold tracking-[-0.04em]"
          >
            {SITE.name}
            <span className="text-neutral-400">.</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/"
              aria-label={t.legal.back}
              className="inline-flex size-11 items-center justify-center gap-2 text-sm text-neutral-600 underline-offset-4 transition-colors hover:text-black hover:underline sm:w-auto"
            >
              <ArrowLeft className="size-4" />
              <span className="hidden sm:inline">{t.legal.back}</span>
            </Link>
            <LangSwitch />
          </div>
        </div>
      </header>

      <main id="konten" className="shell py-12 sm:py-16 lg:py-20">
        {children}
      </main>

      <SiteFooter linkToLanding />
    </div>
  )
}
