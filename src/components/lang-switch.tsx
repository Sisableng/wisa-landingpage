import { useI18n, type Lang } from "@/i18n"
import { cn } from "@/lib/utils"

const langs: Lang[] = ["id", "en"]

export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n()

  return (
    <div
      role="group"
      aria-label={t.common.switchLang}
      className={cn(
        "inline-flex h-11 items-center rounded-full border border-neutral-300 bg-white p-0.5",
        className
      )}
    >
      {langs.map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => setLang(value)}
          aria-pressed={lang === value}
          className={cn(
            "flex h-full min-w-9 items-center justify-center rounded-full px-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:min-w-10",
            lang === value
              ? "bg-black text-white"
              : "text-neutral-500 hover:text-black"
          )}
        >
          {value}
        </button>
      ))}
    </div>
  )
}
