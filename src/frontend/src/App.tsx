import { Toaster } from "@/components/ui/sonner";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { AppLayout } from "./components/AppLayout";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { Competitors } from "./pages/Competitors";
import { Dashboard } from "./pages/Dashboard";
import { Keywords } from "./pages/Keywords";
import { Listings } from "./pages/Listings";
import { Login } from "./pages/Login";
import { Settings } from "./pages/Settings";

// Root route
const rootRoute = createRootRoute();

// Login route
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});

// Authenticated layout route
const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "auth",
  component: AuthLayout,
});

function AuthLayout() {
  const { identity, isInitializing } = useInternetIdentity();

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center animate-pulse" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    throw redirect({ to: "/login" });
  }

  return (
    <AppLayout>
      <RouterOutlet />
    </AppLayout>
  );
}

import { Outlet as RouterOutlet } from "@tanstack/react-router";

const dashboardRoute = createRoute({
  getParentRoute: () => authRoute,
  path: "/",
  component: Dashboard,
});

const listingsRoute = createRoute({
  getParentRoute: () => authRoute,
  path: "/listings",
  component: Listings,
});

const keywordsRoute = createRoute({
  getParentRoute: () => authRoute,
  path: "/keywords",
  component: Keywords,
});

const competitorsRoute = createRoute({
  getParentRoute: () => authRoute,
  path: "/competitors",
  component: Competitors,
});

const settingsRoute = createRoute({
  getParentRoute: () => authRoute,
  path: "/settings",
  component: Settings,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  authRoute.addChildren([
    dashboardRoute,
    listingsRoute,
    keywordsRoute,
    competitorsRoute,
    settingsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}
