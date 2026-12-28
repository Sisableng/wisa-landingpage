import { useEffect } from "react"

export function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]")
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => {
        item.dataset.reveal = "visible"
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          ;(entry.target as HTMLElement).dataset.reveal = "visible"
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}
