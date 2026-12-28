import { ArrowUpRight, Smartphone } from "lucide-react"
import { SectionMeta } from "@/components/section-meta"
import { SITE } from "@/config"
import { useI18n } from "@/i18n"
import { useLatestApkUrl } from "@/lib/latest-apk"

export function Download() {
  const { t } = useI18n()
  const d = t.download
  const downloadUrl = useLatestApkUrl(
    SITE.releaseRepo,
    SITE.downloadLinks.android
  )

  return (
    <section id="unduh" className="bg-background py-20 sm:py-28">
      <div className="shell">
        <SectionMeta label={d.label} index="07 / 09" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              className="text-4xl leading-[0.95] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl"
              data-reveal=""
            >
              {d.titleLead}{" "}
              <span className="block font-serif text-[1.08em] font-normal tracking-[-0.01em] italic">
                {d.titleAccent}
              </span>
            </h2>
            <p
              className="mt-6 max-w-md text-base leading-relaxed text-neutral-600"
              data-reveal=""
            >
              {d.description}
            </p>
            <p className="mt-8 text-sm text-neutral-500" data-reveal="">
              {d.comingSoon}
            </p>
          </div>

          <div className="self-center lg:col-span-7" data-reveal="">
            <a
              href={downloadUrl}
              className="group flex items-center justify-between gap-6 border border-neutral-950 bg-white p-7 transition-colors hover:bg-neutral-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:p-10"
            >
              <span className="flex items-center gap-5 sm:gap-7">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-current sm:size-16">
                  <Smartphone className="size-6" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-[11px] font-medium tracking-[0.2em] text-neutral-500 uppercase group-hover:text-neutral-400">
                    {d.androidMeta}
                  </span>
                  <span className="mt-1 block text-2xl font-semibold tracking-tight sm:text-3xl">
                    {d.androidCta}
                  </span>
                </span>
              </span>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-current transition-transform group-hover:translate-x-1">
                <ArrowUpRight className="size-5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
