import { LegalDocument } from "@/components/legal-document"
import termsEn from "@/content/legal/terms.en.md?raw"
import termsId from "@/content/legal/terms.id.md?raw"
import { useI18n } from "@/i18n"

export function TermsPage() {
  const { t, lang } = useI18n()
  const legal = t.legal.terms

  return (
    <LegalDocument
      pageKey="terms"
      label={legal.label}
      title={legal.title}
      description={legal.description}
      content={lang === "en" ? termsEn : termsId}
    />
  )
}
