import { useEffect, useState } from "react"
import { Link } from "@tanstack/react-router"
import { Menu, X } from "lucide-react"
import { LangSwitch } from "@/components/lang-switch"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n"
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
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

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
      className={cn(
        "sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-colors",
        scrolled ? "border-neutral-200" : "border-transparent"
      )}
    >
      <div
        className={cn(
          "shell flex items-center justify-between gap-2 transition-[padding] duration-300",
          scrolled ? "py-2.5" : "py-4"
        )}
      >
        <Link
          to="/"
          aria-label={t.common.brandAria}
          onClick={() => setOpen(false)}
          // className="text-[1.6rem] leading-none font-semibold tracking-[-0.04em]"
        >
          {/*{SITE.name}
          <span className="text-neutral-400">.</span>*/}
          <Logo className="md:size-12" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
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
            className="h-11 rounded-full bg-black px-3 text-[11px] font-medium text-white hover:bg-neutral-800 sm:px-5 sm:text-sm"
          >
            {t.common.downloadCta}
          </Button>
          <Button
            variant="ghost"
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

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-neutral-200 bg-white md:hidden"
        >
          <nav aria-label="Mobile" className="shell flex flex-col py-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-neutral-100 py-4 text-2xl font-medium tracking-tight"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
