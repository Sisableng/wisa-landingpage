import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "@tanstack/react-router"
import { ReactLenis } from "lenis/react"
import "lenis/dist/lenis.css"
import "./index.css"
import { I18nProvider } from "@/i18n"
import { router } from "@/router"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <ReactLenis
        root
        options={{ anchors: true, stopInertiaOnNavigate: true }}
      />
      <RouterProvider router={router} />
    </I18nProvider>
  </StrictMode>
)
