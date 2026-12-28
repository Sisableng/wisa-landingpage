import { useEffect, useState } from "react"
import { Link } from "@tanstack/react-router"
import { DotIcon, Menu, X } from "lucide-react"
import { LangSwitch } from "@/components/lang-switch"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n"
import { useDockProgress } from "@/lib/use-dock-progress"
import { cn } from "@/lib/utils"
import Logo from "./logo"

const navItems = [
  { href: "#fitur", key: "features" },
  { href: "#cara-kerja", key: "howItWorks" },
  { href: "#privasi", key: "privacy" },
  { href: "#unduh", key: "download" },
] as const

export function SiteHeader() {
  const { t } = useI18n()
  const headerRef = useDockProgress()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header
      ref={headerRef}
      className="dock-scope pointer-events-none fixed inset-x-0 top-0 z-50"
    >
      <div className="dock-bar pointer-events-auto">
        <div className="dock-landing-inner mx-auto flex w-full max-w-360 items-center justify-between">
          <Link
            to="/"
            aria-label={t.common.brandAria}
            onClick={() => setOpen(false)}
            className="shrink-0"
          >
            <span className="dock-logo block">
              <Logo style={{ width: "100%", height: "auto" }} />
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="dock-nav mx-10 hidden items-center md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-neutral-600 underline-offset-4 transition-colors hover:text-black hover:underline"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LangSwitch />
            <Button
              nativeButton={false}
              render={<a href="#unduh" />}
              className="h-11 rounded-full bg-black px-3 text-[11px] font-medium text-white transition-colors hover:bg-neutral-800 sm:px-[calc(1.25rem_-_var(--dock)*0.375rem)] sm:text-sm"
            >
              {t.common.downloadCta}
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              className="size-11 rounded-full md:hidden"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "dock-menu pointer-events-auto md:hidden",
          open && "dock-menu-open"
        )}
      >
        <nav aria-label="Mobile" className="dock-menu-nav flex flex-col">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-1.5 border-b border-neutral-100 py-4 text-base font-medium tracking-tight last:border-b-0"
            >
              <DotIcon />
              {t.nav[item.key]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
