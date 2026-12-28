import { Link } from "@tanstack/react-router"
import { LangSwitch } from "@/components/lang-switch"
import { SITE } from "@/config"
import { useI18n } from "@/i18n"
import Logo from "./logo"

const footerItems = [
  { href: "#fitur", key: "features" },
  { href: "#privasi", key: "privacy" },
  { href: "#faq", key: "faq" },
  { href: "#unduh", key: "download" },
] as const

export function SiteFooter({
  linkToLanding = false,
}: {
  linkToLanding?: boolean
}) {
  const { t } = useI18n()
  const year = new Date().getFullYear()
  const anchorBase = linkToLanding ? "/" : ""

  return (
    <footer className="bg-background">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-end gap-5">
              <Logo />
              <div className="space-y-0.5">
                <p className="text-2xl leading-none font-semibold tracking-[-0.04em]">
                  {SITE.name}
                  <span className="text-neutral-400">.</span>
                </p>
                <p className="text-xs text-muted-foreground">Wise & Save</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-6 md:col-span-4 md:col-start-9 md:items-end">
            <nav aria-label={t.footer.navLabel}>
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm md:justify-end">
                {footerItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={`${anchorBase}${item.href}`}
                      className="text-neutral-600 underline-offset-4 transition-colors hover:text-black hover:underline"
                    >
                      {t.nav[item.key]}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    to="/syarat-ketentuan"
                    className="text-neutral-600 underline-offset-4 transition-colors hover:text-black hover:underline"
                  >
                    {t.legal.terms.label}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/kebijakan-privasi"
                    className="text-neutral-600 underline-offset-4 transition-colors hover:text-black hover:underline"
                  >
                    {t.legal.privacy.label}
                  </Link>
                </li>
              </ul>
            </nav>
            <LangSwitch />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. {t.footer.rights}
          </p>
          <p>{t.footer.madeFor}</p>
        </div>
      </div>
    </footer>
  )
}
