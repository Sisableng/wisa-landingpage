import { useMemo } from "react"
import { LegalLayout } from "@/components/legal-layout"
import { Markdown } from "@/components/markdown"
import { SectionMeta } from "@/components/section-meta"
import { Toc } from "@/components/toc"
import { SITE } from "@/config"
import { useI18n } from "@/i18n"
import { formatDate } from "@/lib/format"
import { interpolate } from "@/lib/interpolate"
import { extractToc } from "@/lib/toc"
import { usePageMeta } from "@/lib/use-page-meta"

type LegalDocumentProps = {
  pageKey: "terms" | "privacy"
  label: string
  title: string
  description: string
  content: string
}

export function LegalDocument({
  pageKey,
  label,
  title,
  description,
  content,
}: LegalDocumentProps) {
  const { t, locale } = useI18n()
  const resolved = useMemo(
    () =>
      interpolate(content, {
        contactEmail: SITE.contactEmail,
        lastUpdated: formatDate(SITE.legalLastUpdated, locale),
      }),
    [content, locale]
  )
  const headings = useMemo(() => extractToc(resolved), [resolved])

  usePageMeta(pageKey, title, description)

  return (
    <LegalLayout>
      <SectionMeta label={label} index="Legal" />

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <Toc headings={headings} label={t.legal.toc} />
          </div>
        </aside>

        <article className="min-w-0 lg:col-span-9">
          <div className="max-w-3xl">
            <Markdown>{resolved}</Markdown>
          </div>
        </article>
      </div>
    </LegalLayout>
  )
}
