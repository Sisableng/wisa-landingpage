import { SITE } from "../config.ts"
import { id } from "../i18n/id.ts"

export type PageKey = "home" | "terms" | "privacy"

export type PageMeta = {
  path: string
  title: string
  description: string
  image: string
  url: string
  imageUrl: string
}

const siteUrl = SITE.url.replace(/\/+$/, "")

const page = (
  path: string,
  title: string,
  description: string,
  image: string
): PageMeta => ({
  path,
  title,
  description,
  image,
  url: `${siteUrl}${path}`,
  imageUrl: `${siteUrl}${image}`,
})

export const PAGES = {
  home: page("/", id.meta.title, id.meta.description, "/og/home.png"),
  terms: page(
    "/syarat-ketentuan",
    id.legal.terms.title,
    id.legal.terms.description,
    "/og/terms.png"
  ),
  privacy: page(
    "/kebijakan-privasi",
    id.legal.privacy.title,
    id.legal.privacy.description,
    "/og/privacy.png"
  ),
} satisfies Record<PageKey, PageMeta>

export function pageKeyForPath(path: string): PageKey {
  const pathname = path.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/"

  if (pathname === "/syarat-ketentuan") return "terms"
  if (pathname === "/kebijakan-privasi") return "privacy"
  return "home"
}

const TOKEN_RE =
  /__(?:SITE_NAME|SITE_URL|DOWNLOAD_URL|PAGE_TITLE|PAGE_DESCRIPTION|PAGE_URL|PAGE_OG_IMAGE)__/g

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, (char) => HTML_ESCAPES[char])
}

export function renderPageHtml(html: string, key: PageKey) {
  const page = PAGES[key]
  const values: Record<string, string> = {
    __SITE_NAME__: SITE.name,
    __SITE_URL__: siteUrl,
    __DOWNLOAD_URL__: SITE.downloadLinks.android,
    __PAGE_TITLE__: page.title,
    __PAGE_DESCRIPTION__: page.description,
    __PAGE_URL__: page.url,
    __PAGE_OG_IMAGE__: page.imageUrl,
  }
  const rendered = html.replace(TOKEN_RE, (token) => escapeHtml(values[token]))

  if (/__[A-Z][A-Z_]*__/.test(rendered)) {
    throw new Error(`Unresolved HTML token for page "${key}"`)
  }

  return rendered
}
