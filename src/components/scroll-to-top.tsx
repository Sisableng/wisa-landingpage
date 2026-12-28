import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { useLenis } from "lenis/react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n"
import { cn } from "@/lib/utils"

const SHOW_AFTER = 400

export function ScrollToTop() {
  const { t } = useI18n()
  const lenis = useLenis()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <Button
      type="button"
      size="icon-lg"
      aria-label={t.common.scrollToTop}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      title={t.common.scrollToTop}
      onClick={() => {
        if (lenis) lenis.scrollTo(0)
        else window.scrollTo({ top: 0 })
      }}
      className={cn(
        "fixed right-5 bottom-5 z-40 size-12 rounded-full bg-black text-white shadow-lg shadow-black/15 transition-all duration-200 hover:bg-neutral-800 motion-reduce:transition-none sm:right-8 sm:bottom-8",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <ArrowUp className="size-5" />
    </Button>
  )
}
