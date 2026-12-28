import { describe, expect, test } from "bun:test"
import { existsSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { PAGES, pageKeyForPath, renderPageHtml } from "../src/lib/page-meta"

const indexHtml = readFileSync(
  new URL("../index.html", import.meta.url),
  "utf8"
)

describe("page metadata", () => {
  test("maps routes to pages", () => {
    expect(pageKeyForPath("/")).toBe("home")
    expect(pageKeyForPath("/syarat-ketentuan?lang=en")).toBe("terms")
    expect(pageKeyForPath("/kebijakan-privasi/")).toBe("privacy")
    expect(pageKeyForPath("/tidak-ada")).toBe("home")
  })

  test("points each page at its own absolute og image", () => {
    for (const page of Object.values(PAGES)) {
      expect(page.url).toBe(`https://wisa.wildanm.my.id${page.path}`)
      expect(page.imageUrl).toBe(`https://wisa.wildanm.my.id${page.image}`)
      expect(
        existsSync(
          fileURLToPath(new URL(`../public${page.image}`, import.meta.url))
        )
      ).toBe(true)
    }
  })

  test("renders per-page html without leftover tokens", () => {
    const terms = renderPageHtml(indexHtml, "terms")

    expect(terms).toContain("<title>Syarat &amp; Ketentuan — Wisa</title>")
    expect(terms).toContain(
      '<link rel="canonical" href="https://wisa.wildanm.my.id/syarat-ketentuan" />'
    )
    expect(terms).toMatch(
      /property="og:image"\s+content="https:\/\/wisa\.wildanm\.my\.id\/og\/terms\.png"/
    )
    expect(terms).toMatch(
      /name="twitter:image"\s+content="https:\/\/wisa\.wildanm\.my\.id\/og\/terms\.png"/
    )
    expect(terms).not.toMatch(/__[A-Z][A-Z_]*__/)

    const home = renderPageHtml(indexHtml, "home")

    expect(home).toMatch(
      /property="og:url"\s+content="https:\/\/wisa\.wildanm\.my\.id\/"/
    )
    expect(home).toMatch(
      /property="og:image"\s+content="https:\/\/wisa\.wildanm\.my\.id\/og\/home\.png"/
    )
    expect(home).not.toMatch(/__[A-Z][A-Z_]*__/)
    expect(home).toContain(
      '<meta name="robots" content="index, follow, max-image-preview:large" />'
    )
  })

  test("renders a noindex 404 page without canonical or structured data", () => {
    const notFound = renderPageHtml(indexHtml, "notFound")

    expect(notFound).toContain("<title>404 — Wisa</title>")
    expect(notFound).toContain(
      '<meta name="robots" content="noindex, follow" />'
    )
    expect(notFound).not.toContain('rel="canonical"')
    expect(notFound).not.toContain("application/ld+json")
    expect(notFound).toMatch(
      /property="og:image"\s+content="https:\/\/wisa\.wildanm\.my\.id\/og\/default\.png"/
    )
    expect(notFound).not.toMatch(/__[A-Z][A-Z_]*__/)
    expect(
      existsSync(
        fileURLToPath(new URL("../public/og/default.png", import.meta.url))
      )
    ).toBe(true)
  })

  test("keeps robots.txt and sitemap.xml in sync with pages", () => {
    const robots = readFileSync(
      new URL("../public/robots.txt", import.meta.url),
      "utf8"
    )
    const sitemap = readFileSync(
      new URL("../public/sitemap.xml", import.meta.url),
      "utf8"
    )

    expect(robots).toContain("Allow: /")
    expect(robots).toContain(`Sitemap: ${PAGES.home.url}sitemap.xml`)

    for (const page of Object.values(PAGES)) {
      expect(sitemap).toContain(`<loc>${page.url}</loc>`)
    }
  })
})
