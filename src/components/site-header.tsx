import { useEffect, useState } from "react"
import { Link } from "@tanstack/react-router"
import { Menu, X } from "lucide-react"
import { LangSwitch } from "@/components/lang-switch"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n"
import { useDocked } from "@/lib/use-docked"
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
  const docked = useDocked()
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "pointer-events-auto mx-auto border-solid transition-all duration-300 ease-out motion-reduce:transition-none",
          docked
            ? "mt-3 w-[calc(100%-1.5rem)] max-w-2xl rounded-full border border-neutral-200 bg-white/85 shadow-lg shadow-black/5 backdrop-blur-xl"
            : "w-full max-w-[100vw] rounded-none border-b border-transparent bg-white/90 backdrop-blur-md"
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-360 items-center justify-between transition-[padding,gap] duration-300 ease-out motion-reduce:transition-none",
            docked
              ? "gap-2 px-3 py-2 sm:gap-4 sm:px-4"
              : "gap-2 px-5 py-4 sm:px-8 lg:px-16"
          )}
        >
          <Link
            to="/"
            aria-label={t.common.brandAria}
            onClick={() => setOpen(false)}
            className="shrink-0"
          >
            <Logo
              className={cn(
                "transition-[width,height] duration-300 ease-out motion-reduce:transition-none",
                docked ? "size-10 md:size-9" : "md:size-12"
              )}
            />
          </Link>

          <nav
            aria-label="Primary"
            className={cn(
              "hidden items-center transition-[gap] duration-300 ease-out motion-reduce:transition-none md:flex",
              docked ? "gap-5" : "gap-8"
            )}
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
              className={cn(
                "h-11 rounded-full bg-black text-[11px] font-medium text-white hover:bg-neutral-800 sm:text-sm",
                docked ? "px-3 sm:px-3.5" : "px-3 sm:px-5"
              )}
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
      </div>

      {open && (
        <div
          id="mobile-menu"
          className={cn(
            "pointer-events-auto transition-all duration-300 ease-out motion-reduce:transition-none md:hidden",
            docked
              ? "mx-auto mt-2 w-[calc(100%-1.5rem)] max-w-2xl rounded-3xl border border-neutral-200 bg-white/95 shadow-lg shadow-black/5 backdrop-blur-xl"
              : "w-full border-t border-neutral-200 bg-white"
          )}
        >
          <nav
            aria-label="Mobile"
            className={cn("flex flex-col", docked ? "px-3 py-1" : "shell py-2")}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-neutral-100 py-4 text-2xl font-medium tracking-tight last:border-b-0"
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
