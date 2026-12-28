import { Link } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"
import { SITE } from "@/config"
import { useI18n } from "@/i18n"
import { usePageMeta } from "@/lib/use-page-meta"

export function NotFoundPage() {
  const { t } = useI18n()
  usePageMeta("notFound", `404 — ${SITE.name}`, t.notFound.description)

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-stone-50 px-5 text-center text-neutral-950">
      <p className="font-serif text-8xl leading-none italic sm:text-9xl">404</p>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600">
        {t.notFound.description}
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        <ArrowLeft className="size-4" />
        {t.notFound.back}
      </Link>
    </main>
  )
}
