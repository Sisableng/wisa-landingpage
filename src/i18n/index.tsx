import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { en } from "./en"
import { id } from "./id"

export type Lang = "id" | "en"
export type Dictionary = typeof id

const dictionaries: Record<Lang, Dictionary> = { id, en }
const STORAGE_KEY = "lang"

type I18nValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Dictionary
  locale: string
}

const I18nContext = createContext<I18nValue | undefined>(undefined)

function readStoredLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === "en" || stored === "id" ? stored : "id"
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readStoredLang)
  const t = dictionaries[lang]
  const locale = lang === "id" ? "id-ID" : "en-US"

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t, locale }), [lang, t, locale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
