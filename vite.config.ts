import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { SITE } from "./src/config.ts"

function siteHtml() {
  const url = SITE.url.replace(/\/+$/, "")
  const tokens: Record<string, string> = {
    __SITE_NAME__: SITE.name,
    __SITE_URL__: url,
    __DOWNLOAD_URL__: SITE.downloadLinks.android,
  }

  return {
    name: "site-html",
    transformIndexHtml: (html: string) =>
      html.replace(
        /__SITE_NAME__|__SITE_URL__|__DOWNLOAD_URL__/g,
        (token) => tokens[token]
      ),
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
