import { useEffect, useRef } from "react"

export const DOCK_DISTANCE = 350

export function dockAmount(scrollY: number, reducedMotion: boolean) {
  if (reducedMotion) return scrollY >= DOCK_DISTANCE ? 1 : 0
  return Math.min(1, Math.max(0, scrollY / DOCK_DISTANCE))
}

export function useDockProgress() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const update = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
      ref.current?.style.setProperty(
        "--dock",
        dockAmount(window.scrollY, reduced).toFixed(4)
      )
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return ref
}
