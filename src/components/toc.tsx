import { useEffect, useState } from "react"
import { Plus } from "lucide-react"
import { findActiveHeadingId, type TocHeading } from "@/lib/toc"
import { cn } from "@/lib/utils"

function TocList({
  headings,
  activeId,
}: {
  headings: TocHeading[]
  activeId: string
}) {
  return (
    <ol className="text-sm">
      {headings.map((heading) => {
        const active = heading.id === activeId
        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              aria-current={active ? "location" : undefined}
              className={cn(
                "block border-l py-1.5 transition-colors",
                heading.level === 3 ? "pl-7" : "pl-3",
                active
                  ? "border-neutral-950 font-medium text-neutral-950"
                  : "border-neutral-200 text-neutral-600 hover:border-neutral-400 hover:text-black"
              )}
            >
              {heading.text}
            </a>
          </li>
        )
      })}
    </ol>
  )
}

export function Toc({
  headings,
  label,
}: {
  headings: TocHeading[]
  label: string
}) {
  const [activeId, setActiveId] = useState("")

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null)
    if (elements.length === 0) return

    let frame = 0
    const update = () => {
      frame = 0
      setActiveId(
        findActiveHeadingId(
          elements.map((element) => ({
            id: element.id,
            top: element.getBoundingClientRect().top,
          })),
          // sticky legal header (72px) plus breathing room
          120
        ) ?? ""
      )
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [headings])

  return (
    <>
      <details className="border border-neutral-200 bg-white p-4 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
          {label}
          <Plus className="size-4 text-neutral-500" />
        </summary>
        <nav
          aria-label={label}
          className="mt-3 border-t border-neutral-200 pt-3"
        >
          <TocList headings={headings} activeId={activeId} />
        </nav>
      </details>

      <nav aria-label={label} className="hidden lg:block">
        <p className="border-b border-neutral-200 pb-3 text-[11px] font-medium tracking-[0.2em] text-neutral-500 uppercase">
          {label}
        </p>
        <div className="mt-4">
          <TocList headings={headings} activeId={activeId} />
        </div>
      </nav>
    </>
  )
}
