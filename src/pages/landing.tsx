import { SiteHeader } from "@/components/site-header"
import { Benefits } from "@/components/sections/benefits"
import { Download } from "@/components/sections/download"
import { Faq } from "@/components/sections/faq"
import { Features } from "@/components/sections/features"
import { FinalCta } from "@/components/sections/final-cta"
import { Hero } from "@/components/sections/hero"
import { HowItWorks } from "@/components/sections/how-it-works"
import { MoreFeatures } from "@/components/sections/more-features"
import { Privacy } from "@/components/sections/privacy"
import { SiteFooter } from "@/components/site-footer"
import { useI18n } from "@/i18n"
import { usePageMeta } from "@/lib/use-page-meta"
import { useReveal } from "@/lib/use-reveal"

export function LandingPage() {
  const { t } = useI18n()
  usePageMeta("home", t.meta.title, t.meta.description)
  useReveal()

  return (
    <div className="min-h-svh bg-background text-neutral-950">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-black focus:px-4 focus:py-2.5 focus:text-sm focus:text-white"
      >
        {t.common.skipToContent}
      </a>
      <SiteHeader />
      <div aria-hidden="true" className="h-[77px]" />
      <main id="konten">
        <Hero />
        <Benefits />
        <Features />
        <HowItWorks />
        <MoreFeatures />
        <Privacy />
        <Download />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  )
}
