import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router"
import { ScrollToTop } from "@/components/scroll-to-top"
import { LandingPage } from "@/pages/landing"
import { NotFoundPage } from "@/pages/not-found"
import { PrivacyPage } from "@/pages/privacy"
import { TermsPage } from "@/pages/terms"

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <ScrollToTop />
    </>
  ),
  notFoundComponent: NotFoundPage,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
})

const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/syarat-ketentuan",
  component: TermsPage,
})

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/kebijakan-privasi",
  component: PrivacyPage,
})

const routeTree = rootRoute.addChildren([indexRoute, termsRoute, privacyRoute])

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
