import { LegalDocument } from "@/components/legal-document"
import privacyEn from "@/content/legal/privacy.en.md?raw"
import privacyId from "@/content/legal/privacy.id.md?raw"
import { useI18n } from "@/i18n"

export function PrivacyPage() {
  const { t, lang } = useI18n()
  const legal = t.legal.privacy

  return (
    <LegalDocument
      pageKey="privacy"
      label={legal.label}
      title={legal.title}
      description={legal.description}
      content={lang === "en" ? privacyEn : privacyId}
    />
  )
}
