import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import {
  PAGES,
  pageKeyForPath,
  renderPageHtml,
  type PageKey,
} from "./src/lib/page-meta.ts"

const pageFiles: Record<PageKey, string> = {
  home: "index.html",
  terms: "syarat-ketentuan.html",
  privacy: "kebijakan-privasi.html",
}

function siteHtml(): Plugin {
  let building = false
  let outDir = ""

  return {
    name: "site-html",
    configResolved(config) {
      building = config.command === "build"
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        if (building) return html
        return renderPageHtml(html, pageKeyForPath(ctx.originalUrl ?? ctx.path))
      },
    },
    closeBundle() {
      if (!building) return
      const template = readFileSync(resolve(outDir, "index.html"), "utf8")
      for (const key of Object.keys(PAGES) as PageKey[]) {
        writeFileSync(
          resolve(outDir, pageFiles[key]),
          renderPageHtml(template, key)
        )
      }
      writeFileSync(
        resolve(outDir, "404.html"),
        renderPageHtml(template, "notFound")
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), siteHtml()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
})
