import { describe, expect, test } from "bun:test"
import { extractToc, findActiveHeadingId } from "../src/lib/toc"

describe("extractToc", () => {
  test("extracts h2/h3, strips inline markdown, skips fences, and dedupes slugs", () => {
    const markdown = [
      "# Title",
      "",
      "## First Section",
      "",
      "### Sub *section* with `code`",
      "",
      "```md",
      "## Not a heading",
      "```",
      "",
      "## First Section",
      "",
      "#### Too deep",
      "",
      "## [Linked](https://example.com) heading",
    ].join("\n")

    expect(extractToc(markdown)).toEqual([
      { id: "first-section", text: "First Section", level: 2 },
      { id: "sub-section-with-code", text: "Sub section with code", level: 3 },
      { id: "first-section-1", text: "First Section", level: 2 },
      { id: "linked-heading", text: "Linked heading", level: 2 },
    ])
  })

  test("counts the h1 in slug dedupe like rehype-slug does", () => {
    const markdown = ["# Overview", "", "## Overview"].join("\n")

    expect(extractToc(markdown)).toEqual([
      { id: "overview-1", text: "Overview", level: 2 },
    ])
  })
})

describe("findActiveHeadingId", () => {
  const items = [
    { id: "a", top: 40 },
    { id: "b", top: 120 },
    { id: "c", top: 260 },
    { id: "d", top: 400 },
  ]

  test("picks the last heading above the offset", () => {
    expect(findActiveHeadingId(items, 120)).toBe("b")
    expect(findActiveHeadingId(items, 300)).toBe("c")
  })

  test("falls back to the first heading and handles empty input", () => {
    expect(findActiveHeadingId(items, -10)).toBe("a")
    expect(findActiveHeadingId([], 120)).toBeUndefined()
  })
})
