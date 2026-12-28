import { useCallback, useEffect, useRef } from "react"
import { useLenis } from "lenis/react"

export const DOCK_END = 0.05

export function dockAmount(progress: number, reducedMotion: boolean) {
  if (reducedMotion) return progress >= DOCK_END ? 1 : 0
  return Math.min(1, Math.max(0, progress / DOCK_END))
}

export function useDockProgress() {
  const ref = useRef<HTMLElement>(null)
  const update = useCallback((lenis: { progress: number; limit: number }) => {
    // Lenis reports progress 1 while the page has nothing to scroll.
    const progress = lenis.limit === 0 ? 0 : lenis.progress
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    ref.current?.style.setProperty(
      "--dock",
      dockAmount(progress, reduced).toFixed(4)
    )
  }, [])

  const lenis = useLenis(update, [])

  useEffect(() => {
    if (!lenis) return
    const raf = requestAnimationFrame(() => update(lenis))
    return () => cancelAnimationFrame(raf)
  }, [lenis, update])

  return ref
}
