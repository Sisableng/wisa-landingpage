import { useEffect } from "react"
import { NOT_FOUND, PAGES, type MetaKey } from "@/lib/page-meta"

function setMeta(attr: "name" | "property", key: string, content: string) {
  document
    .querySelector(`meta[${attr}="${key}"]`)
    ?.setAttribute("content", content)
}

export function usePageMeta(key: MetaKey, title: string, description: string) {
  useEffect(() => {
    const page = key === "notFound" ? NOT_FOUND : PAGES[key]
    document.title = title
    setMeta("name", "description", description)
    setMeta(
      "name",
      "robots",
      page.indexable
        ? "index, follow, max-image-preview:large"
        : "noindex, follow"
    )
    setMeta("property", "og:title", title)
    setMeta("property", "og:description", description)
    setMeta("property", "og:url", page.url)
    setMeta("property", "og:image", page.imageUrl)
    setMeta("property", "og:image:alt", title)
    setMeta("name", "twitter:title", title)
    setMeta("name", "twitter:description", description)
    setMeta("name", "twitter:image", page.imageUrl)
    setMeta("name", "twitter:image:alt", title)

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    )
    if (page.indexable) {
      if (!canonical) {
        canonical = document.createElement("link")
        canonical.rel = "canonical"
        document.head.append(canonical)
      }
      canonical.href = page.url
    } else {
      canonical?.remove()
    }
  }, [key, title, description])
}
