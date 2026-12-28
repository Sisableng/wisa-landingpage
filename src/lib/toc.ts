import GithubSlugger from "github-slugger"

export type TocHeading = {
  id: string
  text: string
  level: 2 | 3
}

const headingPattern = /^(#{1,6})\s+(.+?)\s*#*\s*$/
const fencePattern = /^\s*(`{3,}|~{3,})/

function stripInlineMarkdown(text: string) {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/`([^`]+)`/g, "$1")
    .trim()
}

// Mirrors rehype-slug: every heading consumes a slug so TOC ids match rendered ids.
export function extractToc(markdown: string): TocHeading[] {
  const slugger = new GithubSlugger()
  const headings: TocHeading[] = []
  let fenceMarker: string | null = null

  for (const line of markdown.split(/\r?\n/)) {
    const fence = line.match(fencePattern)
    if (fence) {
      if (fenceMarker === null) {
        fenceMarker = fence[1][0]
      } else if (fence[1][0] === fenceMarker) {
        fenceMarker = null
      }
      continue
    }
    if (fenceMarker !== null) continue

    const match = line.match(headingPattern)
    if (!match) continue

    const text = stripInlineMarkdown(match[2])
    if (!text) continue

    const id = slugger.slug(text)
    const level = match[1].length
    if (level === 2 || level === 3) {
      headings.push({ id, text, level })
    }
  }

  return headings
}

export function findActiveHeadingId(
  items: { id: string; top: number }[],
  offset: number
): string | undefined {
  let active = items[0]?.id
  for (const item of items) {
    if (item.top <= offset) active = item.id
    else break
  }
  return active
}
